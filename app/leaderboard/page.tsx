"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { GameHeader } from "@/components/game/game-header";
import { useSession } from "@/lib/auth-client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Trophy, Crown, Zap, Flame, ChevronUp, ChevronDown, Minus } from "lucide-react";

const leaderboardData = [
  { rank: 1, user: { id: "1", name: "MarioMaster", level: 50, xp: 125000, streak: 45 }, score: 125000 },
  { rank: 2, user: { id: "2", name: "LuigiPro", level: 48, xp: 118500, streak: 30 }, score: 118500 },
  { rank: 3, user: { id: "3", name: "PeachLearner", level: 45, xp: 112000, streak: 28 }, score: 112000 },
  { rank: 4, user: { id: "4", name: "ToadDev", level: 42, xp: 105000, streak: 21 }, score: 105000 },
  { rank: 5, user: { id: "5", name: "YoshiCoder", level: 40, xp: 98000, streak: 18 }, score: 98000 },
  { rank: 6, user: { id: "6", name: "BowserQuest", level: 38, xp: 92000, streak: 15 }, score: 92000 },
  { rank: 7, user: { id: "7", name: "KoopaTrooper", level: 35, xp: 85000, streak: 12 }, score: 85000 },
  { rank: 8, user: { id: "8", name: "GoombaGamer", level: 32, xp: 78000, streak: 10 }, score: 78000 },
  { rank: 9, user: { id: "9", name: "StarPower", level: 30, xp: 72000, streak: 8 }, score: 72000 },
  { rank: 10, user: { id: "10", name: "MushroomNewbie", level: 25, xp: 65000, streak: 5 }, score: 65000 },
];

function getRankBadge(rank: number) {
  if (rank === 1) return "🥇";
  if (rank === 2) return "🥈";
  if (rank === 3) return "🥉";
  return null;
}

export default function LeaderboardPage() {
  const { data: session } = useSession();
  const [mounted, setMounted] = useState(false);
  const [period, setPeriod] = useState("weekly");

  useEffect(() => { setMounted(true); }, []);

  const currentUser = { rank: 42, xp: 3450, streak: 7, change: 3 };

  if (!mounted) {
    return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-500" /></div>;
  }

  return (
    <div className="min-h-screen bg-background">
      <GameHeader />
      <div className="container px-4 py-6 sm:py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black mb-2 flex items-center justify-center gap-2"><Trophy className="h-6 w-6 sm:h-8 sm:w-8 text-amber-500" />Leaderboard</h1>
          <p className="text-muted-foreground text-sm sm:text-base">Compete with other learners and climb the ranks!</p>
        </motion.div>

        {session?.user && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-6 sm:mb-8">
            <Card className="bg-gradient-to-r from-red-500 via-orange-500 to-green-500 text-white border-0 rounded-xl sm:rounded-2xl">
              <CardContent className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/20 rounded-full flex items-center justify-center text-xl sm:text-2xl font-bold">{session.user.name?.charAt(0) || "U"}</div>
                    <div><h3 className="text-lg sm:text-xl font-bold">{session.user.name}</h3><p className="text-white/80 text-sm sm:text-base">Level {session.user.level || 12}</p></div>
                  </div>
                  <div className="flex items-center gap-4 sm:gap-8">
                    <div className="text-center"><p className="text-2xl sm:text-3xl font-bold">{currentUser.rank}</p><p className="text-white/80 text-xs sm:text-sm">Your Rank</p></div>
                    <div className="text-center"><p className="text-2xl sm:text-3xl font-bold flex items-center justify-center gap-1">{currentUser.change > 0 ? <><ChevronUp className="h-5 w-5 sm:h-6 sm:w-6 text-green-400" />{currentUser.change}</> : currentUser.change < 0 ? <><ChevronDown className="h-5 w-5 sm:h-6 sm:w-6 text-red-400" />{Math.abs(currentUser.change)}</> : <Minus className="h-5 w-5 sm:h-6 sm:w-6" />}</p><p className="text-white/80 text-xs sm:text-sm">Position</p></div>
                    <div className="text-center"><p className="text-2xl sm:text-3xl font-bold flex items-center justify-center gap-1"><Zap className="h-5 w-5 sm:h-6 sm:w-6 text-yellow-300" />{(session.user.xp || 3450).toLocaleString()}</p><p className="text-white/80 text-xs sm:text-sm">Total XP</p></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Tabs value={period} onValueChange={setPeriod} className="mb-6 sm:mb-8">
            <TabsList className="grid w-full max-w-sm mx-auto grid-cols-3 p-1"><TabsTrigger value="weekly" className="font-bold text-xs sm:text-sm">Weekly</TabsTrigger><TabsTrigger value="monthly" className="font-bold text-xs sm:text-sm">Monthly</TabsTrigger><TabsTrigger value="alltime" className="font-bold text-xs sm:text-sm">All Time</TabsTrigger></TabsList>

            <TabsContent value={period} className="mt-6">
              <div className="flex items-end justify-center gap-3 sm:gap-4 mb-6 sm:mb-8">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-center">
                  <div className="mb-2"><Avatar className="w-12 h-12 sm:w-16 sm:h-16 mx-auto border-4 border-gray-400"><AvatarFallback className="bg-gray-400 text-white text-lg sm:text-xl font-bold">{leaderboardData[1].user.name.charAt(0)}</AvatarFallback></Avatar></div>
                  <div className="bg-gradient-to-t from-gray-400 to-gray-300 rounded-t-xl px-4 sm:px-6 py-3 sm:py-4"><p className="font-bold text-gray-800 text-xs sm:text-base truncate max-w-[80px] sm:max-w-[100px]">{leaderboardData[1].user.name}</p><p className="text-xs sm:text-sm text-gray-600">Lvl {leaderboardData[1].user.level}</p><p className="text-sm sm:text-base font-bold text-gray-800 mt-1">{(leaderboardData[1].score || 0).toLocaleString()} XP</p></div><div className="text-3xl sm:text-4xl">🥈</div>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-center">
                  <div className="mb-2 relative"><Avatar className="w-14 h-14 sm:w-20 sm:h-20 mx-auto border-4 border-yellow-400"><AvatarFallback className="bg-gradient-to-br from-yellow-400 to-orange-500 text-white text-xl sm:text-2xl font-bold">{leaderboardData[0].user.name.charAt(0)}</AvatarFallback></Avatar><div className="absolute -top-2 -right-2 text-xl sm:text-2xl">👑</div></div>
                  <div className="bg-gradient-to-t from-yellow-400 to-yellow-300 rounded-t-xl px-6 sm:px-8 py-4 sm:py-6"><p className="font-bold text-gray-800 text-sm sm:text-base truncate max-w-[100px] sm:max-w-[120px]">{leaderboardData[0].user.name}</p><p className="text-xs sm:text-sm text-gray-600">Lvl {leaderboardData[0].user.level}</p><p className="text-base sm:text-xl font-bold text-gray-800 mt-1">{leaderboardData[0].score.toLocaleString()} XP</p></div><div className="text-4xl sm:text-5xl">🥇</div>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="text-center">
                  <div className="mb-2"><Avatar className="w-12 h-12 sm:w-16 sm:h-16 mx-auto border-4 border-amber-600"><AvatarFallback className="bg-amber-600 text-white text-lg sm:text-xl font-bold">{leaderboardData[2].user.name.charAt(0)}</AvatarFallback></Avatar></div>
                  <div className="bg-gradient-to-t from-amber-600 to-amber-400 rounded-t-xl px-4 sm:px-6 py-3 sm:py-4"><p className="font-bold text-gray-800 text-xs sm:text-base truncate max-w-[80px] sm:max-w-[100px]">{leaderboardData[2].user.name}</p><p className="text-xs sm:text-sm text-gray-600">Lvl {leaderboardData[2].user.level}</p><p className="text-sm sm:text-base font-bold text-gray-800 mt-1">{(leaderboardData[2].score || 0).toLocaleString()} XP</p></div><div className="text-3xl sm:text-4xl">🥉</div>
                </motion.div>
              </div>

              <Card className="border-2 border-red-400/30 rounded-xl sm:rounded-2xl">
                <CardContent className="p-0">
                  <div className="divide-y">{leaderboardData.slice(3).map((entry, index) => (<motion.div key={entry.user.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + index * 0.05 }} className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 hover:bg-muted/50 transition-colors"><div className="w-8 sm:w-12 text-center font-bold text-red-500 text-sm sm:text-base">#{entry.rank}</div><Avatar className="w-8 h-8 sm:w-10 sm:h-10"><AvatarFallback className="bg-gradient-to-br from-red-500 to-orange-500 text-white text-sm sm:text-base">{entry.user.name.charAt(0)}</AvatarFallback></Avatar><div className="flex-1 min-w-0"><p className="font-bold text-sm sm:text-base truncate">{entry.user.name}</p><div className="flex items-center gap-1 sm:gap-2 text-xs text-muted-foreground"><span>Lvl {entry.user.level}</span><span>•</span><span className="flex items-center gap-1"><Flame className="h-3 w-3 text-orange-500" />{entry.user.streak}</span></div></div><div className="text-right"><p className="font-bold text-sm sm:text-base">{(entry.score || 0).toLocaleString()} XP</p></div>{getRankBadge(entry.rank) && <div className="text-xl sm:text-2xl">{getRankBadge(entry.rank)}</div>}</motion.div>))}</div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}
