"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { GameHeader, XPProgress, AchievementBadge } from "@/components/game/game-header";
import { CourseCard } from "@/components/game/course-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Trophy, Flame, Zap, Target, Crown, ChevronRight, Play, Clock } from "lucide-react";

const myCourses = [
  { id: "1", title: "Game Development Fundamentals", slug: "game-dev-fundamentals", description: "Learn the core principles of game development", thumbnail: "", difficulty: "beginner" as const, category: "Game Development", duration: 480, totalXp: 2500, price: 0, enrolledCount: 12543, rating: 4.8, isEnrolled: true, progress: 65 },
  { id: "2", title: "Advanced JavaScript Quest", slug: "advanced-js-quest", description: "Master JavaScript from intermediate to advanced", thumbnail: "", difficulty: "intermediate" as const, category: "Web Development", duration: 600, totalXp: 3000, price: 0, enrolledCount: 8932, rating: 4.9, isEnrolled: true, progress: 30 },
];

const achievements = [
  { id: "1", name: "First Steps", description: "Complete your first lesson", icon: "👣", rarity: "common" as const, unlocked: true },
  { id: "2", name: "Quiz Master", description: "Score 100% on a quiz", icon: "🎯", rarity: "rare" as const, unlocked: true },
  { id: "3", name: "Week Warrior", description: "Maintain a 7-day streak", icon: "🔥", rarity: "epic" as const, unlocked: false },
  { id: "4", name: "Course Champion", description: "Complete 5 courses", icon: "🏆", rarity: "legendary" as const, unlocked: false },
  { id: "5", name: "Speed Learner", description: "Complete 10 lessons in one day", icon: "⚡", rarity: "rare" as const, unlocked: true },
];

const recentActivity = [
  { type: "lesson", title: "Completed: Variables & Data Types", xp: 20, time: "2 hours ago" },
  { type: "quiz", title: "Quiz Passed: JavaScript Basics", xp: 30, time: "3 hours ago" },
  { type: "achievement", title: "Unlocked: First Steps", xp: 50, time: "Yesterday" },
  { type: "lesson", title: "Started: Functions & Scope", xp: 0, time: "Yesterday" },
];

export default function DashboardPage() {
  const { data: session, isPending } = useSession();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const userData = session?.user || { name: "Player One", level: 12, xp: 3450, streak: 7 };
  const currentLevelXp = (userData.level - 1) * 1000;
  const xpProgress = Math.round(((userData.xp - currentLevelXp) / 1000) * 100);

  if (!mounted) {
    return (<div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-500" /></div>);
  }

  return (
    <div className="min-h-screen bg-background">
      <GameHeader />

      <div className="container px-4 py-6 sm:py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-black mb-2">Welcome back, <span className="text-red-500">{userData.name}</span>! 👋</h1>
          <p className="text-muted-foreground text-sm sm:text-base">Ready to continue your learning adventure?</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="bg-gradient-to-br from-red-500 to-orange-500 text-white border-0 rounded-xl"><CardContent className="p-4"><div className="flex items-center gap-3"><div className="p-2 bg-white/20 rounded-lg"><Crown className="h-5 w-5" /></div><div><p className="text-xs text-white/80">Level</p><p className="text-2xl font-black">{userData.level}</p></div></div></CardContent></Card>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <Card className="bg-gradient-to-br from-amber-400 to-orange-500 text-white border-0 rounded-xl"><CardContent className="p-4"><div className="flex items-center gap-3"><div className="p-2 bg-white/20 rounded-lg"><Zap className="h-5 w-5" /></div><div><p className="text-xs text-white/80">Total XP</p><p className="text-2xl font-black">{(userData.xp || 0).toLocaleString()}</p></div></div></CardContent></Card>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="bg-gradient-to-br from-orange-400 to-red-500 text-white border-0 rounded-xl"><CardContent className="p-4"><div className="flex items-center gap-3"><div className="p-2 bg-white/20 rounded-lg"><Flame className="h-5 w-5" /></div><div><p className="text-xs text-white/80">Day Streak</p><p className="text-2xl font-black">{userData.streak}</p></div></div></CardContent></Card>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
            <Card className="bg-gradient-to-br from-green-400 to-emerald-500 text-white border-0 rounded-xl"><CardContent className="p-4"><div className="flex items-center gap-3"><div className="p-2 bg-white/20 rounded-lg"><BookOpen className="h-5 w-5" /></div><div><p className="text-xs text-white/80">Courses</p><p className="text-2xl font-black">{myCourses.length}</p></div></div></CardContent></Card>
          </motion.div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          <div className="lg:col-span-2 space-y-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <div className="flex items-center justify-between mb-4"><h2 className="text-lg sm:text-xl font-bold">Continue Learning</h2><Button variant="ghost" size="sm" asChild><Link href="/courses">View All<ChevronRight className="ml-1 h-4 w-4" /></Link></Button></div>
              <div className="grid sm:grid-cols-2 gap-4">{myCourses.map((course) => (<CourseCard key={course.id} {...course} />))}</div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
              <Card className="border-2 border-red-400/30 rounded-xl"><CardHeader><CardTitle className="flex items-center gap-2"><Target className="h-5 w-5 text-red-500" />Level Progress</CardTitle></CardHeader><CardContent><div className="space-y-4"><div className="flex justify-between items-center"><span className="text-sm text-muted-foreground">Level {userData.level} → Level {userData.level + 1}</span><span className="text-sm font-bold">{userData.xp - currentLevelXp} / 1000 XP</span></div><Progress value={xpProgress} className="h-3" /><p className="text-xs text-muted-foreground">{1000 - (userData.xp - currentLevelXp)} XP to next level</p></div></CardContent></Card>
            </motion.div>
          </div>

          <div className="space-y-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
              <Card className="border-2 border-red-400/30 rounded-xl"><CardHeader><CardTitle className="flex items-center gap-2"><Clock className="h-5 w-5 text-red-500" />Recent Activity</CardTitle></CardHeader><CardContent><div className="space-y-4">{recentActivity.map((activity, index) => (<div key={index} className="flex items-start gap-3 pb-4 border-b last:border-0 last:pb-0"><div className="mt-1 text-xl">{activity.type === "lesson" ? "📚" : activity.type === "quiz" ? "🎯" : "🏆"}</div><div className="flex-1 min-w-0"><p className="text-sm font-medium truncate">{activity.title}</p><div className="flex items-center gap-2 text-xs text-muted-foreground"><span>{activity.time}</span>{activity.xp > 0 && <span className="text-amber-500 flex items-center gap-1"><Zap className="h-3 w-3" />+{activity.xp} XP</span>}</div></div></div>))}</div></CardContent></Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
              <Card className="border-2 border-amber-400/30 rounded-xl"><CardHeader><CardTitle className="flex items-center gap-2"><Trophy className="h-5 w-5 text-amber-500" />Achievements</CardTitle></CardHeader><CardContent><div className="grid grid-cols-5 gap-2">{achievements.map((achievement) => (<AchievementBadge key={achievement.id} name={achievement.name} description={achievement.description} icon={achievement.icon} rarity={achievement.rarity} unlocked={achievement.unlocked} />))}</div><Button variant="outline" className="w-full mt-4 border-2 border-red-400 text-red-600 hover:bg-red-500 hover:text-white font-bold" asChild><Link href="/achievements">View All<ChevronRight className="ml-2 h-4 w-4" /></Link></Button></CardContent></Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
