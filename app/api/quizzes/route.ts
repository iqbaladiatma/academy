import { NextRequest, NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { db } from "@/server/db";
import { quizzes, questions, answerOptions, user } from "@/server/db/schema";
import { auth } from "@/lib/auth";
import { eq, desc } from "drizzle-orm";

// GET /api/quizzes - Get quiz details
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const quizId = searchParams.get("id");

    if (!quizId) {
      return NextResponse.json(
        { error: "Quiz ID is required" },
        { status: 400 }
      );
    }

    const quiz = await db.query.quizzes.findFirst({
      where: eq(quizzes.id, quizId),
      with: {
        questions: {
          orderBy: questions.orderIndex,
          with: {
            options: {
              orderBy: answerOptions.orderIndex,
            },
          },
        },
      },
    });

    if (!quiz) {
      return NextResponse.json(
        { error: "Quiz not found" },
        { status: 404 }
      );
    }

    // Remove correct answers from options for client
    const sanitizedQuiz = {
      ...quiz,
      questions: quiz.questions?.map((q) => ({
        ...q,
        options: q.options?.map((o) => ({
          id: o.id,
          questionId: o.questionId,
          optionText: o.optionText,
          orderIndex: o.orderIndex,
          // Don't send isCorrect to client
        })),
      })),
    };

    return NextResponse.json(sanitizedQuiz);
  } catch (error) {
    console.error("Failed to fetch quiz:", error);
    return NextResponse.json(
      { error: "Failed to fetch quiz" },
      { status: 500 }
    );
  }
}

// POST /api/quizzes - Create a new quiz (admin only)
export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Check if user is admin
    const dbUser = await db.query.user.findFirst({
      where: eq(user.id, session.user.id),
    });

    if (!dbUser || dbUser.role !== "admin") {
      return NextResponse.json(
        { error: "Unauthorized - Admin only" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const {
      lessonId,
      moduleId,
      title,
      description,
      type,
      timeLimit,
      passingScore,
      xpReward,
      maxAttempts,
      shuffleQuestions,
      showCorrectAnswers,
      questions: quizQuestions,
    } = body;

    const [quiz] = await db.insert(quizzes).values({
      id: nanoid(),
      lessonId,
      moduleId,
      title,
      description,
      type: type || "practice",
      timeLimit,
      passingScore: passingScore || 70,
      xpReward: xpReward || 30,
      maxAttempts: maxAttempts || 0,
      shuffleQuestions: shuffleQuestions || false,
      showCorrectAnswers: showCorrectAnswers !== false,
    }).returning();

    // Add questions if provided
    if (quizQuestions && quizQuestions.length > 0) {
      for (const q of quizQuestions) {
        const [question] = await db.insert(questions).values({
          id: nanoid(),
          quizId: quiz.id,
          type: q.type || "multiple_choice",
          question: q.question,
          explanation: q.explanation,
          points: q.points || 10,
          orderIndex: q.orderIndex || 0,
        }).returning();

        // Add answer options
        if (q.options && q.options.length > 0) {
          for (const opt of q.options) {
            await db.insert(answerOptions).values({
              id: nanoid(),
              questionId: question.id,
              optionText: opt.text,
              isCorrect: opt.isCorrect || false,
              orderIndex: opt.orderIndex || 0,
            });
          }
        }
      }
    }

    return NextResponse.json(quiz, { status: 201 });
  } catch (error) {
    console.error("Failed to create quiz:", error);
    return NextResponse.json(
      { error: "Failed to create quiz" },
      { status: 500 }
    );
  }
}

// POST /api/quizzes/submit - Submit quiz answers
export async function PUT(request: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { quizId, answers } = body;

    // Get quiz with questions
    const quiz = await db.query.quizzes.findFirst({
      where: eq(quizzes.id, quizId),
      with: {
        questions: {
          with: {
            options: true,
          },
        },
      },
    });

    if (!quiz) {
      return NextResponse.json(
        { error: "Quiz not found" },
        { status: 404 }
      );
    }

    // Calculate score
    let score = 0;
    let maxScore = 0;
    const results: Record<string, any> = {};

    for (const question of quiz.questions || []) {
      maxScore += question.points;
      const userAnswer = answers[question.id];
      const correctOption = question.options?.find((o) => o.isCorrect);

      if (correctOption && userAnswer === correctOption.id) {
        score += question.points;
        results[question.id] = { correct: true, points: question.points };
      } else {
        results[question.id] = {
          correct: false,
          points: 0,
          correctAnswer: correctOption?.id,
        };
      }
    }

    const percentage = Math.round((score / maxScore) * 100);
    const passed = percentage >= (quiz.passingScore || 70);
    const xpEarned = passed ? Math.round(quiz.xpReward || 30) : 0;

    // Save attempt (you would use the quizAttempts table here)

    return NextResponse.json({
      score,
      maxScore,
      percentage,
      passed,
      xpEarned,
      results,
      showCorrectAnswers: quiz.showCorrectAnswers,
      correctAnswers: quiz.showCorrectAnswers
        ? quiz.questions?.map((q) => ({
            questionId: q.id,
            correctOptionId: q.options?.find((o) => o.isCorrect)?.id,
            explanation: q.explanation,
          }))
        : undefined,
    });
  } catch (error) {
    console.error("Failed to submit quiz:", error);
    return NextResponse.json(
      { error: "Failed to submit quiz" },
      { status: 500 }
    );
  }
}
