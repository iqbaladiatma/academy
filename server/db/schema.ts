import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";

// ============ AUTH TABLES ============
export const user = sqliteTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: integer("email_verified", { mode: "boolean" }).default(false),
  image: text("image"),
  role: text("role").default("member").notNull(), // admin, member, user
  xp: integer("xp").default(0).notNull(), // Game XP points
  level: integer("level").default(1).notNull(), // Game level based on XP
  streak: integer("streak").default(0).notNull(), // Learning streak days
  lastLoginAt: integer("last_login_at", { mode: "timestamp" }),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const session = sqliteTable("session", {
  id: text("id").primaryKey(),
  expiresAt: integer("expires_at", { mode: "timestamp" }).notNull(),
  token: text("token").notNull().unique(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const account = sqliteTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: integer("access_token_expires_at", { mode: "timestamp" }),
  refreshTokenExpiresAt: integer("refresh_token_expires_at", { mode: "timestamp" }),
  scope: text("scope"),
  password: text("password"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const verification = sqliteTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: integer("expires_at", { mode: "timestamp" }).notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ============ COURSE TABLES ============
export const courses = sqliteTable("courses", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description").notNull(),
  thumbnail: text("thumbnail"),
  bannerImage: text("banner_image"),
  difficulty: text("difficulty").default("beginner").notNull(), // beginner, intermediate, advanced
  category: text("category").notNull(),
  tags: text("tags"), // JSON array stored as text
  duration: integer("duration").default(0).notNull(), // in minutes
  totalXp: integer("total_xp").default(100).notNull(), // XP earned on completion
  price: integer("price").default(0).notNull(), // Price in IDR (0 = free)
  priceCrypto: text("price_crypto"), // Crypto price in USDT/BTC
  isPublished: integer("is_published", { mode: "boolean" }).default(false).notNull(),
  isFeatured: integer("is_featured", { mode: "boolean" }).default(false).notNull(),
  instructor: text("instructor"),
  maxStudents: integer("max_students"),
  enrolledCount: integer("enrolled_count").default(0).notNull(),
  rating: real("rating").default(0).notNull(),
  reviewCount: integer("review_count").default(0).notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const modules = sqliteTable("modules", {
  id: text("id").primaryKey(),
  courseId: text("course_id").notNull().references(() => courses.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description"),
  orderIndex: integer("order_index").default(0).notNull(),
  xpReward: integer("xp_reward").default(50).notNull(),
  isLocked: integer("is_locked", { mode: "boolean" }).default(false).notNull(),
  unlockAfterModuleId: text("unlock_after_module_id"), // Module ID required to unlock
  duration: integer("duration").default(0).notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const lessons = sqliteTable("lessons", {
  id: text("id").primaryKey(),
  moduleId: text("module_id").notNull().references(() => modules.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description"),
  type: text("type").default("video").notNull(), // video, article, interactive, code
  content: text("content"), // Video URL, article content, or interactive data
  duration: integer("duration").default(0).notNull(), // in minutes
  orderIndex: integer("order_index").default(0).notNull(),
  xpReward: integer("xp_reward").default(20).notNull(),
  isPreview: integer("is_preview", { mode: "boolean" }).default(false).notNull(),
  resources: text("resources"), // JSON array of downloadable resources
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ============ QUIZ TABLES ============
export const quizzes = sqliteTable("quizzes", {
  id: text("id").primaryKey(),
  lessonId: text("lesson_id").references(() => lessons.id, { onDelete: "cascade" }),
  moduleId: text("module_id").references(() => modules.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description"),
  type: text("type").default("practice").notNull(), // practice, assessment, challenge
  timeLimit: integer("time_limit"), // in seconds, null = no limit
  passingScore: integer("passing_score").default(70).notNull(),
  xpReward: integer("xp_reward").default(30).notNull(),
  maxAttempts: integer("max_attempts").default(0).notNull(), // 0 = unlimited
  shuffleQuestions: integer("shuffle_questions", { mode: "boolean" }).default(false).notNull(),
  showCorrectAnswers: integer("show_correct_answers", { mode: "boolean" }).default(true).notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const questions = sqliteTable("questions", {
  id: text("id").primaryKey(),
  quizId: text("quiz_id").notNull().references(() => quizzes.id, { onDelete: "cascade" }),
  type: text("type").default("multiple_choice").notNull(), // multiple_choice, true_false, fill_blank, matching,排序
  question: text("question").notNull(),
  explanation: text("explanation"), // Shown after answering
  points: integer("points").default(10).notNull(),
  orderIndex: integer("order_index").default(0).notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const answerOptions = sqliteTable("answer_options", {
  id: text("id").primaryKey(),
  questionId: text("question_id").notNull().references(() => questions.id, { onDelete: "cascade" }),
  optionText: text("option_text").notNull(),
  isCorrect: integer("is_correct", { mode: "boolean" }).default(false).notNull(),
  orderIndex: integer("order_index").default(0).notNull(),
});

// ============ USER PROGRESS TABLES ============
export const enrollments = sqliteTable("enrollments", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  courseId: text("course_id").notNull().references(() => courses.id, { onDelete: "cascade" }),
  status: text("status").default("active").notNull(), // active, completed, paused
  enrolledAt: integer("enrolled_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  completedAt: integer("completed_at", { mode: "timestamp" }),
  progressPercent: integer("progress_percent").default(0).notNull(),
  totalXpEarned: integer("total_xp_earned").default(0).notNull(),
  lastAccessedAt: integer("last_accessed_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const lessonProgress = sqliteTable("lesson_progress", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  lessonId: text("lesson_id").notNull().references(() => lessons.id, { onDelete: "cascade" }),
  status: text("status").default("not_started").notNull(), // not_started, in_progress, completed
  progress: integer("progress").default(0).notNull(), // percentage
  timeSpent: integer("time_spent").default(0).notNull(), // in seconds
  xpEarned: integer("xp_earned").default(0).notNull(),
  completedAt: integer("completed_at", { mode: "timestamp" }),
});

export const quizAttempts = sqliteTable("quiz_attempts", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  quizId: text("quiz_id").notNull().references(() => quizzes.id, { onDelete: "cascade" }),
  score: integer("score").notNull(),
  maxScore: integer("max_score").notNull(),
  percentage: real("percentage").notNull(),
  passed: integer("passed", { mode: "boolean" }).notNull(),
  timeSpent: integer("time_spent").notNull(), // in seconds
  answers: text("answers"), // JSON of user answers
  xpEarned: integer("xp_earned").default(0).notNull(),
  attemptNumber: integer("attempt_number").default(1).notNull(),
  startedAt: integer("started_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  completedAt: integer("completed_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ============ ACHIEVEMENTS & GAMIFICATION ============
export const achievements = sqliteTable("achievements", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(), // Icon name or emoji
  category: text("category").notNull(), // course, quiz, streak, social, special
  xpReward: integer("xp_reward").default(0).notNull(),
  requirement: text("requirement").notNull(), // JSON of requirements
  rarity: text("rarity").default("common").notNull(), // common, rare, epic, legendary
  isSecret: integer("is_secret", { mode: "boolean" }).default(false).notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const userAchievements = sqliteTable("user_achievements", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  achievementId: text("achievement_id").notNull().references(() => achievements.id, { onDelete: "cascade" }),
  unlockedAt: integer("unlocked_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const leaderboards = sqliteTable("leaderboards", {
  id: text("id").primaryKey(),
  type: text("type").notNull(), // weekly, monthly, all_time, course
  courseId: text("course_id"), // null for overall leaderboard
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  score: integer("score").notNull(), // XP or other metric
  rank: integer("rank"),
  periodStart: integer("period_start", { mode: "timestamp" }),
  periodEnd: integer("period_end", { mode: "timestamp" }),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ============ PAYMENTS ============
export const payments = sqliteTable("payments", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  courseId: text("course_id").references(() => courses.id, { onDelete: "set null" }),
  amount: integer("amount").notNull(), // in IDR
  currency: text("currency").default("IDR").notNull(),
  paymentMethod: text("payment_method").notNull(), // xendit, crypto, manual
  status: text("status").default("pending").notNull(), // pending, processing, completed, failed, refunded
  externalId: text("external_id"), // Xendit/NowPayments ID
  invoiceUrl: text("invoice_url"),
  metadata: text("metadata"), // JSON for additional data
  completedAt: integer("completed_at", { mode: "timestamp" }),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const cryptoPayments = sqliteTable("crypto_payments", {
  id: text("id").primaryKey(),
  paymentId: text("payment_id").notNull().references(() => payments.id, { onDelete: "cascade" }),
  cryptoCurrency: text("crypto_currency").notNull(), // USDT, BTC, ETH
  network: text("network").notNull(), // TRC20, ERC20, etc
  walletAddress: text("wallet_address").notNull(),
  amountCrypto: text("amount_crypto").notNull(), // Amount in crypto
  amountUsd: text("amount_usd").notNull(),
  exchangeRate: text("exchange_rate").notNull(),
  status: text("status").default("pending").notNull(), // pending, processing, completed, failed
  txHash: text("tx_hash"),
  paidAt: integer("paid_at", { mode: "timestamp" }),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ============ REVIEWS ============
export const reviews = sqliteTable("reviews", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  courseId: text("course_id").notNull().references(() => courses.id, { onDelete: "cascade" }),
  rating: integer("rating").notNull(), // 1-5
  comment: text("comment"),
  isVerified: integer("is_verified", { mode: "boolean" }).default(false).notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// ============ NOTIFICATIONS ============
export const notifications = sqliteTable("notifications", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  type: text("type").notNull(), // achievement, course, reminder, system
  title: text("title").notNull(),
  message: text("message").notNull(),
  data: text("data"), // JSON for additional data
  isRead: integer("is_read", { mode: "boolean" }).default(false).notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});
