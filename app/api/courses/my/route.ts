import { NextRequest, NextResponse } from "next/server";
import { db } from "@/server/db";
import { courses, enrollments } from "@/server/db/schema";
import { auth } from "@/lib/auth";
import { eq, desc } from "drizzle-orm";

// GET /api/courses/my - Get enrolled courses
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

    const userEnrollments = await db
      .select({
        enrollment: enrollments,
        course: courses,
      })
      .from(enrollments)
      .innerJoin(courses, eq(enrollments.courseId, courses.id))
      .where(eq(enrollments.userId, session.user.id))
      .orderBy(desc(enrollments.lastAccessedAt));

    const enrolledCourses = userEnrollments.map((e) => ({
      ...e.course,
      enrollment: {
        status: e.enrollment.status,
        progressPercent: e.enrollment.progressPercent,
        totalXpEarned: e.enrollment.totalXpEarned,
        lastAccessedAt: e.enrollment.lastAccessedAt,
      },
    }));

    return NextResponse.json(enrolledCourses);
  } catch (error) {
    console.error("Failed to fetch my courses:", error);
    return NextResponse.json(
      { error: "Failed to fetch courses" },
      { status: 500 }
    );
  }
}
