import { NextRequest, NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { db } from "@/server/db";
import { courses, user } from "@/server/db/schema";
import { auth } from "@/lib/auth";
import { desc, eq, like, and, or } from "drizzle-orm";

// GET /api/courses - List all courses
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const difficulty = searchParams.get("difficulty");
    const featured = searchParams.get("featured");
    const search = searchParams.get("search");

    let conditions = [eq(courses.isPublished, true)];

    if (category) {
      conditions.push(eq(courses.category, category));
    }

    if (difficulty) {
      conditions.push(eq(courses.difficulty, difficulty));
    }

    if (featured === "true") {
      conditions.push(eq(courses.isFeatured, true));
    }

    if (search) {
      conditions.push(
        or(
          like(courses.title, `%${search}%`),
          like(courses.description, `%${search}%`),
          like(courses.tags, `%${search}%`)
        )
      );
    }

    const allCourses = await db
      .select()
      .from(courses)
      .where(and(...conditions))
      .orderBy(desc(courses.isFeatured), desc(courses.rating));

    return NextResponse.json(allCourses);
  } catch (error) {
    console.error("Failed to fetch courses:", error);
    return NextResponse.json(
      { error: "Failed to fetch courses" },
      { status: 500 }
    );
  }
}

// POST /api/courses - Create a new course (admin only)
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

    // Check if user is admin by querying the database
    const user = await db.query.user.findFirst({
      where: eq(schema.user.id, session.user.id),
    });

    if (!user || user.role !== "admin") {
      return NextResponse.json(
        { error: "Unauthorized - Admin only" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const {
      title,
      description,
      thumbnail,
      difficulty,
      category,
      tags,
      duration,
      totalXp,
      price,
      priceCrypto,
      isFeatured,
      instructor,
    } = body;

    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const [course] = await db.insert(courses).values({
      id: nanoid(),
      title,
      slug,
      description,
      thumbnail,
      difficulty,
      category,
      tags: JSON.stringify(tags || []),
      duration: duration || 0,
      totalXp: totalXp || 100,
      price: price || 0,
      priceCrypto,
      isFeatured: isFeatured || false,
      isPublished: false,
      instructor,
      enrolledCount: 0,
      rating: 0,
      reviewCount: 0,
    }).returning();

    return NextResponse.json(course, { status: 201 });
  } catch (error) {
    console.error("Failed to create course:", error);
    return NextResponse.json(
      { error: "Failed to create course" },
      { status: 500 }
    );
  }
}
