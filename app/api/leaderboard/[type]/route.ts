import { NextRequest, NextResponse } from "next/server";
import { db } from "@/server/db";
import { leaderboards, user } from "@/server/db/schema";
import { eq, desc, limit } from "drizzle-orm";

// GET /api/leaderboard/[type] - Get leaderboard
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ type: string }> }
) {
  try {
    const { type } = await params;

    // For demo, return mock leaderboard data
    // In production, this would query the leaderboards table
    const mockLeaderboard = [
      {
        rank: 1,
        user: { id: "1", name: "GameMaster Pro", image: null, level: 50 },
        score: 125000,
        streak: 45,
      },
      {
        rank: 2,
        user: { id: "2", name: "CodeNinja", image: null, level: 48 },
        score: 118500,
        streak: 30,
      },
      {
        rank: 3,
        user: { id: "3", name: "LearningLegend", image: null, level: 45 },
        score: 112000,
        streak: 28,
      },
      {
        rank: 4,
        user: { id: "4", name: "ByteWarrior", image: null, level: 42 },
        score: 105000,
        streak: 21,
      },
      {
        rank: 5,
        user: { id: "5", name: "PixelPlayer", image: null, level: 40 },
        score: 98000,
        streak: 18,
      },
      {
        rank: 6,
        user: { id: "6", name: "QuestSeeker", image: null, level: 38 },
        score: 92000,
        streak: 15,
      },
      {
        rank: 7,
        user: { id: "7", name: "AchievementHunter", image: null, level: 35 },
        score: 85000,
        streak: 12,
      },
      {
        rank: 8,
        user: { id: "8", name: "SkillCollector", image: null, level: 32 },
        score: 78000,
        streak: 10,
      },
      {
        rank: 9,
        user: { id: "9", name: "XPGrinder", image: null, level: 30 },
        score: 72000,
        streak: 8,
      },
      {
        rank: 10,
        user: { id: "10", name: "NewbieGamer", image: null, level: 25 },
        score: 65000,
        streak: 5,
      },
    ];

    return NextResponse.json(mockLeaderboard);
  } catch (error) {
    console.error("Failed to fetch leaderboard:", error);
    return NextResponse.json(
      { error: "Failed to fetch leaderboard" },
      { status: 500 }
    );
  }
}
