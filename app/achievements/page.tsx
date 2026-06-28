"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { GameHeader } from "@/components/game/game-header";
import { AchievementBadge } from "@/components/game/game-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, Star, Flame, Zap } from "lucide-react";

const allAchievements = [
  { id: "1", name: "First Steps", description: "Complete your first lesson", icon: "👣", category: "course", rarity: "common" as const, unlocked: true },
  { id: "2", name: "Quiz Master", description: "Score 100% on a quiz", icon: "🎯", category: "quiz", rarity: "rare" as const, unlocked: true },
  { id: "3", name: "Week Warrior", description: "Maintain a 7-day streak", icon: "🔥", category: "streak", rarity: "epic" as const, unlocked: false },
  { id: "4", name: "Course Champion", description: "Complete 5 courses", icon: "🏆", category: "course", rarity: "legendary" as const, unlocked: false },
  { id: "5", name: "Speed Learner", description: "Complete 10 lessons in one day", icon: "⚡", category: "course", rarity: "rare" as const, unlocked: true },
  { id: "6", name: "Social Butterfly", description: "Connect with 10 other learners", icon: "🦋", category: "social", rarity: "rare" as const, unlocked: false },
  { id: "7", name: "Night Owl", description: "Study after midnight", icon: "🦉", category: "special", rarity: "common" as const, unlocked: true },
  { id: "8", name: "Early Bird", description: "Study before 6 AM", icon: "🐦", category: "special", rarity: "common" as const, unlocked: false },
  { id: "9", name: "Perfectionist", description: "Complete 50 lessons with 100% quiz score", icon: "💎", category: "quiz", rarity: "legendary" as const, unlocked: false },
  { id: "10", name: "Marathon Runner", description: "30-day learning streak", icon: "🏃", category: "streak", rarity: "epic" as const, unlocked: false },
  { id: "11", name: "Helpful Hero", description: "Answer 10 questions in community", icon: "🦸", category: "social", rarity: "rare" as const, unlocked: false },
  { id: "12", name: "Explorer", description: "Try 5 different course categories", icon: "🗺️", category: "course", rarity: "epic" as const, unlocked: false },
];

export default function AchievementsPage() {
  const [mounted, setMounted] = useState(false);
  const [filter, setFilter] = useState("all");

  useEffect(() => { setMounted(true); }, []);

  const unlockedCount = allAchievements.filter((a) => a.unlocked).length;
  const totalCount = allAchievements.length;

  if (!mounted) {
    return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-500" /></div>;
  }

  const filteredAchievements = filter === "all" ? allAchievements : allAchievements.filter((a) => a.category === filter);

  return (
    <div className="min-h-screen bg-background">
      <GameHeader />
      <div className="container px-4 py-6 sm:py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-black mb-2 flex items-center gap-2"><Trophy className="h-6 w-6 sm:h-8 sm:w-8 text-amber-500" />Achievements</h1>
          <p className="text-muted-foreground text-sm sm:text-base">Collect badges by completing challenges and reaching milestones!</p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="bg-gradient-to-br from-red-500 to-orange-500 text-white border-0 rounded-xl"><CardContent className="p-4"><div className="flex items-center gap-3"><Trophy className="h-6 w-6 sm:h-8 sm:w-8" /><div><p className="text-xl sm:text-2xl font-bold">{unlockedCount}/{totalCount}</p><p className="text-xs sm:text-sm text-white/80">Unlocked</p></div></div></CardContent></Card>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <Card className="bg-gradient-to-br from-amber-400 to-orange-500 text-white border-0 rounded-xl"><CardContent className="p-4"><div className="flex items-center gap-3"><Zap className="h-6 w-6 sm:h-8 sm:w-8" /><div><p className="text-xl sm:text-2xl font-bold">250</p><p className="text-xs sm:text-sm text-white/80">XP Earned</p></div></div></CardContent></Card>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="bg-gradient-to-br from-green-400 to-emerald-500 text-white border-0 rounded-xl"><CardContent className="p-4"><div className="flex items-center gap-3"><Star className="h-6 w-6 sm:h-8 sm:w-8" /><div><p className="text-xl sm:text-2xl font-bold">3</p><p className="text-xs sm:text-sm text-white/80">Legendary</p></div></div></CardContent></Card>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
            <Card className="bg-gradient-to-br from-orange-400 to-red-500 text-white border-0 rounded-xl"><CardContent className="p-4"><div className="flex items-center gap-3"><Flame className="h-6 w-6 sm:h-8 sm:w-8" /><div><p className="text-xl sm:text-2xl font-bold">2</p><p className="text-xs sm:text-sm text-white/80">In Progress</p></div></div></CardContent></Card>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Tabs value={filter} onValueChange={setFilter}>
            <TabsList className="mb-6 flex-wrap p-1"><TabsTrigger value="all" className="font-bold text-xs sm:text-sm">All</TabsTrigger><TabsTrigger value="course" className="font-bold text-xs sm:text-sm">Courses</TabsTrigger><TabsTrigger value="quiz" className="font-bold text-xs sm:text-sm">Quizzes</TabsTrigger><TabsTrigger value="streak" className="font-bold text-xs sm:text-sm">Streaks</TabsTrigger><TabsTrigger value="social" className="font-bold text-xs sm:text-sm">Social</TabsTrigger></TabsList>
            <TabsContent value={filter}>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 sm:gap-4">
                {filteredAchievements.map((achievement, i) => (<motion.div key={achievement.id} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}><AchievementBadge name={achievement.name} description={achievement.description} icon={achievement.icon} rarity={achievement.rarity} unlocked={achievement.unlocked} /></motion.div>))}
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}
