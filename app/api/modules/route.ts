import { NextRequest, NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { db } from "@/server/db";
import { modules, lessons, user } from "@/server/db/schema";
import { auth } from "@/lib/auth";
import { eq, desc } from "drizzle-orm";

// GET /api/modules - Get modules for a course
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const courseId = searchParams.get("courseId");

    if (!courseId) {
      return NextResponse.json(
        { error: "Course ID is required" },
        { status: 400 }
      );
    }

    const courseModules = await db
      .select({
        module: modules,
        lessons: db
          .select()
          .from(lessons)
          .where(eq(lessons.moduleId, modules.id))
          .orderBy(lessons.orderIndex),
      })
      .from(modules)
      .where(eq(modules.courseId, courseId))
      .orderBy(modules.orderIndex);

    return NextResponse.json(courseModules);
  } catch (error) {
    console.error("Failed to fetch modules:", error);
    return NextResponse.json(
      { error: "Failed to fetch modules" },
      { status: 500 }
    );
  }
}

// POST /api/modules - Create a new module (admin only)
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
    const { courseId, title, description, orderIndex, xpReward, duration } = body;

    const [module] = await db.insert(modules).values({
      id: nanoid(),
      courseId,
      title,
      description,
      orderIndex: orderIndex || 0,
      xpReward: xpReward || 50,
      duration: duration || 0,
      isLocked: false,
    }).returning();

    return NextResponse.json(module, { status: 201 });
  } catch (error) {
    console.error("Failed to create module:", error);
    return NextResponse.json(
      { error: "Failed to create module" },
      { status: 500 }
    );
  }
}
