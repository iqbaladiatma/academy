import { NextRequest, NextResponse } from "next/server";
import { db } from "@/server/db";
import { user, enrollments, lessonProgress, userAchievements, quizAttempts } from "@/server/db/schema";
import { auth } from "@/lib/auth";
import { eq, desc, sql, count } from "drizzle-orm";

// GET /api/user/stats - Get user stats
export async function GET(request: NextRequest) {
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

    const userData = await db.query.user.findFirst({
      where: eq(user.id, session.user.id),
    });

    if (!userData) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    // Get enrolled courses count
    const enrolledCount = await db
      .select({ count: count() })
      .from(enrollments)
      .where(eq(enrollments.userId, session.user.id))
      .then((r) => r[0]?.count || 0);

    // Get completed lessons count
    const completedLessons = await db
      .select({ count: count() })
      .from(lessonProgress)
      .where(
        sql`${lessonProgress.userId} = ${session.user.id} AND ${lessonProgress.status} = 'completed'`
      )
      .then((r) => r[0]?.count || 0);

    // Get total quiz attempts
    const quizAttemptsCount = await db
      .select({ count: count() })
      .from(quizAttempts)
      .where(eq(quizAttempts.userId, session.user.id))
      .then((r) => r[0]?.count || 0);

    // Get passed quizzes
    const passedQuizzes = await db
      .select({ count: count() })
      .from(quizAttempts)
      .where(
        sql`${quizAttempts.userId} = ${session.user.id} AND ${quizAttempts.passed} = 1`
      )
      .then((r) => r[0]?.count || 0);

    // Get achievements count
    const achievementsCount = await db
      .select({ count: count() })
      .from(userAchievements)
      .where(eq(userAchievements.userId, session.user.id))
      .then((r) => r[0]?.count || 0);

    // Calculate XP to next level
    const xpPerLevel = 1000;
    const currentLevelXp = (userData.level - 1) * xpPerLevel;
    const xpToNextLevel = xpPerLevel;
    const xpProgress = Math.round(((userData.xp - currentLevelXp) / xpPerLevel) * 100);

    return NextResponse.json({
      user: {
        id: userData.id,
        name: userData.name,
        email: userData.email,
        image: userData.image,
        role: userData.role,
        xp: userData.xp,
        level: userData.level,
        streak: userData.streak,
      },
      stats: {
        enrolledCourses: enrolledCount,
        completedLessons,
        quizAttempts: quizAttemptsCount,
        passedQuizzes,
        achievementsUnlocked: achievementsCount,
      },
      levelProgress: {
        currentXp: userData.xp,
        xpForNextLevel: userData.level * xpPerLevel,
        xpToNextLevel,
        xpProgress: Math.min(xpProgress, 100),
      },
    });
  } catch (error) {
    console.error("Failed to fetch user stats:", error);
    return NextResponse.json(
      { error: "Failed to fetch stats" },
      { status: 500 }
    );
  }
}
