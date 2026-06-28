"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Clock,
  Users,
  Star,
  BookOpen,
  Zap,
  Play,
  Trophy,
  ChevronRight,
} from "lucide-react";

interface CourseCardProps {
  id: string;
  title: string;
  slug: string;
  description: string;
  thumbnail?: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  category: string;
  duration: number;
  totalXp: number;
  price: number;
  enrolledCount: number;
  rating: number;
  isEnrolled?: boolean;
  progress?: number;
}

export function CourseCard({
  id,
  title,
  slug,
  description,
  thumbnail,
  difficulty,
  category,
  duration,
  totalXp,
  price,
  enrolledCount,
  rating,
  isEnrolled,
  progress,
}: CourseCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const difficultyColors = {
    beginner: "bg-green-500/20 text-green-600 border-green-400/30",
    intermediate: "bg-yellow-500/20 text-yellow-600 border-yellow-400/30",
    advanced: "bg-red-500/20 text-red-600 border-red-400/30",
  };

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      onHoverChange={setIsHovered}
      className="relative group"
    >
      {/* Card Background with Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-green-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <Card className="relative overflow-hidden h-full bg-card/80 backdrop-blur border-2 transition-all duration-300 group-hover:border-red-400/40 group-hover:shadow-2xl group-hover:shadow-red-500/10 rounded-xl sm:rounded-2xl">
        {/* Thumbnail */}
        <div className="relative aspect-video sm:aspect-[16/10] overflow-hidden">
          {thumbnail ? (
            <img
              src={thumbnail}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-red-500 via-orange-500 to-green-500 flex items-center justify-center">
              <span className="text-5xl sm:text-6xl">🎮</span>
            </div>
          )}

          {/* Question Block Decoration */}
          <div className="absolute top-2 right-2 w-8 h-8 sm:w-10 sm:h-10 bg-yellow-400 rounded-lg flex items-center justify-center shadow-lg border-2 border-yellow-500">
            <span className="text-sm sm:text-lg font-bold text-yellow-800 question-bounce">?</span>
          </div>

          {/* Difficulty Badge */}
          <div className="absolute top-2 left-2 sm:top-3 sm:left-3">
            <Badge className={`${difficultyColors[difficulty]} border text-xs sm:text-sm`}>
              {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
            </Badge>
          </div>

          {/* Price Badge */}
          <div className="absolute top-8 left-2 sm:top-10 sm:left-3">
            {price === 0 ? (
              <Badge className="bg-green-500/90 text-white text-xs sm:text-sm">
                <Zap className="h-3 w-3 mr-1" />
                FREE
              </Badge>
            ) : (
              <Badge className="bg-red-500/90 text-white text-xs sm:text-sm">
                Rp {(price || 0).toLocaleString("id-ID")}
              </Badge>
            )}
          </div>

          {/* Progress Overlay */}
          {isEnrolled && progress !== undefined && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">
              <div className="text-center text-white p-4">
                <div className="text-3xl sm:text-4xl font-bold mb-2">{progress}%</div>
                <Progress value={progress} className="w-24 sm:w-32 h-2 bg-white/20" />
                <div className="flex items-center justify-center gap-2 mt-2 text-sm">
                  <Play className="h-4 w-4" />
                  Continue Learning
                </div>
              </div>
            </div>
          )}

          {/* Hover Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center"
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
              transition={{ delay: 0.1 }}
            >
              <Button
                size="lg"
                className="bg-red-500 hover:bg-red-600 text-white font-bold px-4 sm:px-6 text-sm sm:text-base"
                asChild
              >
                <Link href={`/courses/${slug}`}>
                  {isEnrolled ? "Continue Quest" : "Start Learning"}
                  <ChevronRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Content */}
        <CardContent className="p-4 sm:p-5">
          {/* Category */}
          <p className="text-xs font-bold text-red-500 mb-2 uppercase tracking-wider">
            {category}
          </p>

          {/* Title */}
          <h3 className="text-base sm:text-lg font-bold mb-2 line-clamp-2 group-hover:text-red-600 transition-colors">
            {title}
          </h3>

          {/* Description */}
          <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 line-clamp-2">
            {description}
          </p>

          {/* Stats */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
              <span>{duration} min</span>
            </div>
            <div className="flex items-center gap-1">
              <Zap className="h-3 w-3 sm:h-4 sm:w-4 text-amber-500" />
              <span>{totalXp} XP</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-3 w-3 sm:h-4 sm:w-4" />
              <span>{enrolledCount.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3 sm:h-4 sm:w-4 text-yellow-500 fill-yellow-500" />
              <span>{rating.toFixed(1)}</span>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-border">
            {isEnrolled ? (
              <div className="flex items-center gap-2">
                <Trophy className="h-4 w-4 sm:h-5 sm:w-5 text-amber-500" />
                <span className="text-xs sm:text-sm font-medium">{progress}% Complete</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                <BookOpen className="h-3 w-3 sm:h-4 sm:w-4" />
                <span>{Math.ceil(duration / 30)} modules</span>
              </div>
            )}
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground group-hover:text-red-500 transition-colors" />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// Featured Course Banner
interface FeaturedCourseProps {
  course: {
    id: string;
    title: string;
    slug: string;
    description: string;
    thumbnail?: string;
    bannerImage?: string;
    difficulty: "beginner" | "intermediate" | "advanced";
    category: string;
    totalXp: number;
    rating: number;
    enrolledCount: number;
  };
}

export function FeaturedCourse({ course }: FeaturedCourseProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-red-500 via-orange-500 to-green-500"
    >
      {/* Background Pattern - Brick-like */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.6'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} 
        />
      </div>

      {/* Cloud decorations */}
      <div className="absolute top-4 left-4 sm:top-8 sm:left-8 w-16 h-8 sm:w-24 sm:h-12 bg-white/20 rounded-full blur-xl" />
      <div className="absolute bottom-4 right-4 sm:bottom-8 sm:right-8 w-20 h-10 sm:w-32 sm:h-16 bg-white/10 rounded-full blur-xl" />

      <div className="relative p-6 sm:p-8 md:p-12 flex flex-col lg:flex-row items-center gap-6 sm:gap-8">
        {/* Content */}
        <div className="flex-1 text-white text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Badge className="bg-white/20 text-white border-white/30 mb-3 sm:mb-4 text-xs sm:text-sm">
              ⭐ Featured Course
            </Badge>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-2xl sm:text-3xl md:text-4xl font-black mb-3 sm:mb-4 text-shadow"
          >
            {course.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-sm sm:text-lg text-white/90 mb-4 sm:mb-6 max-w-xl"
          >
            {course.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-6 sm:mb-8"
          >
            <div className="flex items-center gap-2 bg-white/10 rounded-full px-3 sm:px-4 py-1.5 sm:py-2">
              <Star className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-400 fill-yellow-400" />
              <span className="font-bold text-sm sm:text-base">{course.rating.toFixed(1)}</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 rounded-full px-3 sm:px-4 py-1.5 sm:py-2">
              <Users className="h-4 w-4 sm:h-5 sm:w-5" />
              <span className="text-sm sm:text-base">{course.enrolledCount.toLocaleString()} learners</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 rounded-full px-3 sm:px-4 py-1.5 sm:py-2">
              <Zap className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-300" />
              <span className="font-bold text-sm sm:text-base">{course.totalXp} XP</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Button
              size="lg"
              className="bg-white text-red-600 hover:bg-white/90 font-bold px-6 sm:px-8 text-sm sm:text-base"
              asChild
            >
              <Link href={`/courses/${course.slug}`}>
                Start Your Quest
                <ChevronRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="w-full lg:w-64 xl:w-80 h-48 sm:h-56 lg:h-64 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-white/5 rounded-xl sm:rounded-2xl backdrop-blur-sm" />
          <div className="absolute inset-4 bg-gradient-to-br from-white/30 to-white/10 rounded-lg sm:rounded-xl flex items-center justify-center">
            <span className="text-6xl sm:text-7xl lg:text-8xl">🎮</span>
          </div>
          
          {/* Pipe decoration */}
          <div className="absolute -bottom-2 -right-2 w-12 h-16 sm:w-16 sm:h-20 bg-gradient-to-r from-green-600 to-green-400 rounded-t-lg border-2 border-green-700" />
        </motion.div>
      </div>
    </motion.div>
  );
}

// Admin Stats Card
interface AdminStatsCardProps {
  title: string;
  value: string | number;
  change?: string;
  icon: string;
  color: "violet" | "blue" | "green" | "amber" | "red";
}

export function AdminStatsCard({ title, value, change, icon, color }: AdminStatsCardProps) {
  const colorClasses = {
    violet: "from-violet-500 to-violet-600",
    blue: "from-blue-500 to-blue-600",
    green: "from-green-500 to-green-600",
    amber: "from-amber-500 to-amber-600",
    red: "from-red-500 to-red-600",
  };

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      className="relative overflow-hidden rounded-xl sm:rounded-2xl bg-card border-2"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${colorClasses[color]} opacity-5`} />
      <div className="p-4 sm:p-6">
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <div className={`p-2 sm:p-3 rounded-lg bg-gradient-to-br ${colorClasses[color]} text-white text-lg sm:text-xl`}>
            {icon}
          </div>
          {change && (
            <span className="text-xs sm:text-sm text-green-500 font-medium">{change}</span>
          )}
        </div>
        <h3 className="text-xs sm:text-sm text-muted-foreground font-medium">{title}</h3>
        <p className="text-2xl sm:text-3xl font-bold mt-1">{value}</p>
      </div>
    </motion.div>
  );
}
