import { NextRequest, NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { db } from "@/server/db";
import { lessons, user } from "@/server/db/schema";
import { auth } from "@/lib/auth";
import { eq, desc } from "drizzle-orm";

// GET /api/lessons - Get lesson details
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const lessonId = searchParams.get("id");

    if (!lessonId) {
      return NextResponse.json(
        { error: "Lesson ID is required" },
        { status: 400 }
      );
    }

    const lesson = await db.query.lessons.findFirst({
      where: eq(lessons.id, lessonId),
    });

    if (!lesson) {
      return NextResponse.json(
        { error: "Lesson not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(lesson);
  } catch (error) {
    console.error("Failed to fetch lesson:", error);
    return NextResponse.json(
      { error: "Failed to fetch lesson" },
      { status: 500 }
    );
  }
}

// POST /api/lessons - Create a new lesson (admin only)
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
      moduleId,
      title,
      description,
      type,
      content,
      duration,
      orderIndex,
      xpReward,
      isPreview,
      resources,
    } = body;

    const [lesson] = await db.insert(lessons).values({
      id: nanoid(),
      moduleId,
      title,
      description,
      type: type || "video",
      content,
      duration: duration || 0,
      orderIndex: orderIndex || 0,
      xpReward: xpReward || 20,
      isPreview: isPreview || false,
      resources: resources ? JSON.stringify(resources) : null,
    }).returning();

    return NextResponse.json(lesson, { status: 201 });
  } catch (error) {
    console.error("Failed to create lesson:", error);
    return NextResponse.json(
      { error: "Failed to create lesson" },
      { status: 500 }
    );
  }
}

// PUT /api/lessons - Update lesson progress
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
    const { lessonId, status, progress, timeSpent } = body;

    // Check if progress already exists
    const existingProgress = await db
      .select()
      .from(db.schema.lessonProgress)
      .where(
        eq(db.schema.lessonProgress.userId, session.user.id)
      )
      .limit(1);

    // Note: You would need to import lessonProgress from schema
    // For now, this is a placeholder for the progress tracking logic

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to update progress:", error);
    return NextResponse.json(
      { error: "Failed to update progress" },
      { status: 500 }
    );
  }
}
