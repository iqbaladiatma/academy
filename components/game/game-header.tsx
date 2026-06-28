"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSession, signIn, signOut } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Gamepad2, Trophy, Flame, Zap, Crown, Settings,
  LogOut, User, ChevronDown,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface GameHeaderProps {
  showStats?: boolean;
}

export function GameHeader({ showStats = true }: GameHeaderProps) {
  const { data: session, isPending } = useSession();
  const pathname = usePathname();

  if (isPending) {
    return (
      <header className="sticky top-0 z-50 w-full border-b-4 border-red-500 bg-gradient-to-r from-red-500/10 via-green-500/5 to-red-500/10 backdrop-blur">
        <div className="container flex h-14 sm:h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center">
              <Gamepad2 className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
            </div>
            <span className="text-lg sm:text-xl font-black text-red-600">QuestMario</span>
          </div>
          <div className="h-6 sm:h-8 w-24 sm:w-32 animate-pulse rounded bg-muted" />
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b-4 border-red-500 bg-gradient-to-r from-red-500/10 via-green-500/5 to-red-500/10 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container flex h-14 sm:h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <motion.div whileHover={{ scale: 1.1, rotate: 5 }} whileTap={{ scale: 0.95 }}>
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg">
              <Gamepad2 className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
            </div>
          </motion.div>
          <span className="text-lg sm:text-xl font-black bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent hidden sm:block">
            QuestMario
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-6">
          <Link href="/courses" className={`text-sm font-bold transition-colors hover:text-red-500 ${pathname.startsWith('/courses') ? 'text-red-500' : 'text-foreground'}`}>
            Courses
          </Link>
          <Link href="/leaderboard" className={`text-sm font-bold transition-colors hover:text-red-500 ${pathname === '/leaderboard' ? 'text-red-500' : 'text-foreground'}`}>
            Leaderboard
          </Link>
          <Link href="/achievements" className={`text-sm font-bold transition-colors hover:text-red-500 ${pathname === '/achievements' ? 'text-red-500' : 'text-foreground'}`}>
            Achievements
          </Link>
        </nav>

        {/* User Section */}
        {session?.user ? (
          <div className="flex items-center gap-2 sm:gap-4">
            {showStats && (
              <div className="hidden lg:flex items-center gap-2">
                {/* XP Display */}
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-1.5 px-2 sm:px-3 py-1 rounded-full bg-amber-400/20 border-2 border-amber-400">
                  <Zap className="h-3 w-3 sm:h-4 sm:w-4 text-amber-500" />
                  <span className="text-xs sm:text-sm font-bold text-amber-600">{session.user.xp || 0} XP</span>
                </motion.div>
                {/* Level Display */}
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex items-center gap-1.5 px-2 sm:px-3 py-1 rounded-full bg-red-500/20 border-2 border-red-500">
                  <Crown className="h-3 w-3 sm:h-4 sm:w-4 text-red-500" />
                  <span className="text-xs sm:text-sm font-bold text-red-600">Lvl {session.user.level || 1}</span>
                </motion.div>
                {/* Streak Display */}
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex items-center gap-1.5 px-2 sm:px-3 py-1 rounded-full bg-orange-500/20 border-2 border-orange-500">
                  <Flame className="h-3 w-3 sm:h-4 sm:w-4 text-orange-500" />
                  <span className="text-xs sm:text-sm font-bold text-orange-600">{session.user.streak || 0}</span>
                </motion.div>
              </div>
            )}

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 sm:h-10 sm:w-10 rounded-full">
                  <Avatar className="h-8 w-8 sm:h-10 sm:w-10 border-2 border-red-400">
                    <AvatarImage src={session.user.image || undefined} />
                    <AvatarFallback className="bg-gradient-to-br from-red-500 to-orange-500 text-white font-bold text-sm sm:text-base">
                      {session.user.name?.charAt(0) || "U"}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end">
                <div className="flex items-center gap-2 p-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={session.user.image || undefined} />
                    <AvatarFallback className="bg-gradient-to-br from-red-500 to-orange-500 text-white text-sm">{session.user.name?.charAt(0) || "U"}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold">{session.user.name}</span>
                    <span className="text-xs text-muted-foreground">{session.user.email}</span>
                  </div>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild><Link href="/dashboard" className="flex items-center gap-2"><User className="h-4 w-4" />Dashboard</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/dashboard" className="flex items-center gap-2"><Trophy className="h-4 w-4" />My Progress</Link></DropdownMenuItem>
                {session.user.role === "admin" && (<><DropdownMenuSeparator /><DropdownMenuItem asChild><Link href="/admin" className="flex items-center gap-2 text-red-600 font-bold"><Settings className="h-4 w-4" />Admin Panel</Link></DropdownMenuItem></>)}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => signOut()} className="text-red-500 focus:text-red-500"><LogOut className="h-4 w-4 mr-2" />Sign Out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild className="text-sm"><Link href="/auth">Sign In</Link></Button>
            <Button asChild className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-bold text-sm"><Link href="/auth">Start Learning</Link></Button>
          </div>
        )}
      </div>
    </header>
  );
}

// XP Progress Bar
interface XPProgressProps { currentXp: number; level: number; xpToNextLevel?: number; }
export function XPProgress({ currentXp, level, xpToNextLevel = 1000 }: XPProgressProps) {
  const progress = Math.min((currentXp % xpToNextLevel) / xpToNextLevel, 1) * 100;
  return (<div className="space-y-1"><div className="flex justify-between text-xs"><span className="text-muted-foreground">Level {level}</span><span className="text-muted-foreground">{Math.round(progress)}% to Level {level + 1}</span></div><Progress value={progress} className="h-2 bg-muted" indicatorClassName="bg-gradient-to-r from-amber-400 to-orange-500" /></div>);
}

// Achievement Badge
interface AchievementBadgeProps { name: string; description: string; icon: string; rarity: "common" | "rare" | "epic" | "legendary"; unlocked?: boolean; onClick?: () => void; }
export function AchievementBadge({ name, description, icon, rarity, unlocked = false, onClick }: AchievementBadgeProps) {
  const rarityColors = { common: "from-slate-400 to-slate-500 border-slate-400", rare: "from-blue-400 to-blue-600 border-blue-400", epic: "from-purple-400 to-purple-600 border-purple-400", legendary: "from-amber-400 to-orange-500 border-amber-400" };
  const rarityGlow = { common: "shadow-slate-500/50", rare: "shadow-blue-500/50", epic: "shadow-purple-500/50", legendary: "shadow-amber-500/50" };
  return (<motion.div whileHover={unlocked ? { scale: 1.05, y: -5 } : undefined} whileTap={onClick ? { scale: 0.95 } : undefined} onClick={onClick} className={`relative group cursor-pointer ${!unlocked && "opacity-50 grayscale"}`}><div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-br ${rarityColors[rarity]} border-2 shadow-lg ${rarityGlow[rarity]} flex items-center justify-center transition-all duration-300 ${unlocked ? "shadow-xl" : ""}`}><span className="text-2xl sm:text-3xl filter drop-shadow-lg">{icon}</span></div>{unlocked && (<motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-green-500 rounded-full flex items-center justify-center shadow-lg"><svg className="w-3 h-3 sm:w-4 sm:h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg></motion.div>)}<div className="mt-2 text-center"><p className="text-xs sm:text-sm font-semibold truncate max-[80px] sm:max-[100px]">{name}</p></div></motion.div>);
}

// Streak Flame
interface StreakDisplayProps { streak: number; }
export function StreakDisplay({ streak }: StreakDisplayProps) {
  return (<motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold shadow-lg"><motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1 }}>🔥</motion.div><span>{streak} Day Streak!</span></motion.div>);
}
