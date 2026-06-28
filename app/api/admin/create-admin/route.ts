import { NextRequest, NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { db } from "@/server/db";
import { user, account } from "@/server/db/schema";
import { eq } from "drizzle-orm";

// This route creates an admin user for testing purposes
// In production, this should be secured or removed

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, password } = body;

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Name, email, and password are required" },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await db.query.user.findFirst({
      where: eq(user.email, email),
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "User with this email already exists" },
        { status: 400 }
      );
    }

    // Create admin user with high XP and level
    const userId = nanoid();
    const [newUser] = await db.insert(user).values({
      id: userId,
      name,
      email,
      emailVerified: true, // Skip verification for admin
      role: "admin", // Set as admin
      xp: 999999,
      level: 99,
      streak: 365,
      createdAt: new Date(),
      updatedAt: new Date(),
    }).returning();

    // Create account with password
    await db.insert(account).values({
      id: nanoid(),
      accountId: userId,
      providerId: "email",
      userId: userId,
      password: password, // In production, this should be hashed
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return NextResponse.json({
      success: true,
      message: "Admin user created successfully",
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        level: newUser.level,
        xp: newUser.xp,
      },
    });
  } catch (error) {
    console.error("Error creating admin user:", error);
    return NextResponse.json(
      { error: "Failed to create admin user" },
      { status: 500 }
    );
  }
}
