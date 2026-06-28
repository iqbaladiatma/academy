// Core types for the game-style course platform

export type UserRole = "admin" | "member" | "user";

export type CourseDifficulty = "beginner" | "intermediate" | "advanced";

export type LessonType = "video" | "article" | "interactive" | "code";

export type QuizType = "practice" | "assessment" | "challenge";

export type PaymentMethod = "xendit" | "crypto" | "manual";

export type PaymentStatus = "pending" | "processing" | "completed" | "failed" | "refunded";

export type AchievementRarity = "common" | "rare" | "epic" | "legendary";

export interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
  role: UserRole;
  xp: number;
  level: number;
  streak: number;
  createdAt: Date;
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  thumbnail?: string;
  bannerImage?: string;
  difficulty: CourseDifficulty;
  category: string;
  tags: string[];
  duration: number;
  totalXp: number;
  price: number;
  priceCrypto?: string;
  isPublished: boolean;
  isFeatured: boolean;
  instructor?: string;
  enrolledCount: number;
  rating: number;
  reviewCount: number;
}

export interface Module {
  id: string;
  courseId: string;
  title: string;
  description?: string;
  orderIndex: number;
  xpReward: number;
  isLocked: boolean;
  duration: number;
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  description?: string;
  type: LessonType;
  content: string;
  duration: number;
  orderIndex: number;
  xpReward: number;
  isPreview: boolean;
  resources?: Resource[];
}

export interface Resource {
  name: string;
  url: string;
  type: string;
}

export interface Quiz {
  id: string;
  lessonId?: string;
  moduleId?: string;
  title: string;
  description?: string;
  type: QuizType;
  timeLimit?: number;
  passingScore: number;
  xpReward: number;
  maxAttempts: number;
  questions?: Question[];
}

export interface Question {
  id: string;
  quizId: string;
  type: "multiple_choice" | "true_false" | "fill_blank" | "matching" | "排序";
  question: string;
  explanation?: string;
  points: number;
  orderIndex: number;
  options?: AnswerOption[];
}

export interface AnswerOption {
  id: string;
  questionId: string;
  optionText: string;
  isCorrect: boolean;
  orderIndex: number;
}

export interface QuizAttempt {
  id: string;
  userId: string;
  quizId: string;
  score: number;
  maxScore: number;
  percentage: number;
  passed: boolean;
  timeSpent: number;
  xpEarned: number;
  attemptNumber: number;
}

export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  status: "active" | "completed" | "paused";
  enrolledAt: Date;
  completedAt?: Date;
  progressPercent: number;
  totalXpEarned: number;
  lastAccessedAt: Date;
}

export interface LessonProgress {
  id: string;
  userId: string;
  lessonId: string;
  status: "not_started" | "in_progress" | "completed";
  progress: number;
  timeSpent: number;
  xpEarned: number;
  completedAt?: Date;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  xpReward: number;
  requirement: Record<string, any>;
  rarity: AchievementRarity;
  isSecret: boolean;
}

export interface UserAchievement {
  id: string;
  userId: string;
  achievementId: string;
  achievement?: Achievement;
  unlockedAt: Date;
}

export interface Payment {
  id: string;
  userId: string;
  courseId?: string;
  amount: number;
  currency: string;
  paymentMethod: PaymentMethod;
  status: PaymentStatus;
  externalId?: string;
  invoiceUrl?: string;
  completedAt?: Date;
}

export interface Leaderboard {
  id: string;
  type: string;
  courseId?: string;
  userId: string;
  user?: User;
  score: number;
  rank: number;
}

// Game XP calculations
export const XP_PER_LEVEL = 1000;
export const XP_GAINS = {
  LESSON_COMPLETE: 20,
  MODULE_COMPLETE: 50,
  QUIZ_COMPLETE: 30,
  QUIZ_PERFECT: 50,
  STREAK_BONUS: 10,
  FIRST_COURSE: 100,
};

export function calculateLevel(xp: number): number {
  return Math.floor(xp / XP_PER_LEVEL) + 1;
}

export function xpForNextLevel(currentXp: number): number {
  const currentLevel = calculateLevel(currentXp);
  return currentLevel * XP_PER_LEVEL;
}

export function progressToNextLevel(xp: number): number {
  const currentLevelXp = (calculateLevel(xp) - 1) * XP_PER_LEVEL;
  return ((xp - currentLevelXp) / XP_PER_LEVEL) * 100;
}

export const DIFFICULTY_COLORS: Record<CourseDifficulty, string> = {
  beginner: "text-green-400 bg-green-400/10",
  intermediate: "text-yellow-400 bg-yellow-400/10",
  advanced: "text-red-400 bg-red-400/10",
};

export const RARITY_COLORS: Record<AchievementRarity, string> = {
  common: "from-slate-400 to-slate-600",
  rare: "from-blue-400 to-blue-600",
  epic: "from-purple-400 to-purple-600",
  legendary: "from-amber-400 to-orange-500",
};
