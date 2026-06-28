"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { GameHeader } from "@/components/game/game-header";
import { CourseCard, FeaturedCourse } from "@/components/game/course-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Gamepad2, Zap, Trophy, Flame, Target, BookOpen,
  Users, Star, ArrowRight, Play, Sparkles, Crown,
  Sword, Shield, ChevronRight, Search,
} from "lucide-react";

// Mock data
const featuredCourses = [
  { id: "1", title: "Game Development Fundamentals", slug: "game-dev-fundamentals", description: "Learn the core principles of game development, from concept to playable prototype. Master Unity basics and C# programming for games.", thumbnail: "", difficulty: "beginner" as const, category: "Game Development", totalXp: 2500, rating: 4.8, enrolledCount: 12543 },
  { id: "2", title: "Advanced JavaScript Quest", slug: "advanced-js-quest", description: "Master JavaScript from intermediate to advanced level. Build real-world projects and unlock the secrets of ES6+.", thumbnail: "", difficulty: "intermediate" as const, category: "Web Development", totalXp: 3000, rating: 4.9, enrolledCount: 8932 },
  { id: "3", title: "Python Data Wizard", slug: "python-data-wizard", description: "Become a data wizard with Python! Learn pandas, numpy, and data visualization through interactive challenges.", thumbnail: "", difficulty: "beginner" as const, category: "Data Science", totalXp: 2000, rating: 4.7, enrolledCount: 15678 },
];

const courses = [...featuredCourses, { id: "4", title: "UI/UX Design Mastery", slug: "ui-ux-design-mastery", description: "Design beautiful user interfaces and experiences. Learn Figma, design systems, and user research.", thumbnail: "", difficulty: "beginner" as const, category: "Design", totalXp: 1800, price: 299000, rating: 4.6, enrolledCount: 6234 }, { id: "5", title: "React & Next.js Pro", slug: "react-nextjs-pro", description: "Build production-ready applications with React and Next.js. Server components, API routes, and deployment.", thumbnail: "", difficulty: "advanced" as const, category: "Web Development", totalXp: 3500, price: 399000, rating: 4.9, enrolledCount: 7821 }, { id: "6", title: "Mobile App Development", slug: "mobile-app-dev", description: "Create stunning mobile apps for iOS and Android using React Native. Cross-platform development made easy.", thumbnail: "", difficulty: "intermediate" as const, category: "Mobile Development", totalXp: 2800, price: 349000, rating: 4.7, enrolledCount: 5123 }];

const categories = ["All", "Game Development", "Web Development", "Data Science", "Design", "Mobile Development", "DevOps"];

const stats = [
  { icon: "👥", value: "50K+", label: "Active Learners" },
  { icon: "🎮", value: "200+", label: "Courses" },
  { icon: "⭐", value: "4.8", label: "Average Rating" },
  { icon: "🏆", value: "10M+", label: "XP Earned" },
];

const features = [
  { icon: "🎮", title: "Gamified Learning", description: "Earn XP, unlock achievements, and climb leaderboards as you learn." },
  { icon: "📚", title: "Interactive Content", description: "Hands-on projects and quizzes to test your knowledge." },
  { icon: "🏆", title: "Achievements", description: "Collect badges and showcase your skills." },
  { icon: "👥", title: "Community", description: "Connect with fellow learners and mentors." },
];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (!mounted) {
    return (<div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-500" /></div>);
  }

  return (
    <div className="min-h-screen bg-background">
      <GameHeader />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-green-500/10" />
        <div className="absolute inset-0">
          <div className="absolute top-16 sm:top-20 left-4 sm:left-10 w-32 h-32 sm:w-48 sm:h-48 bg-red-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-16 sm:bottom-20 right-4 sm:right-10 w-40 h-40 sm:w-56 sm:h-56 bg-green-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        </div>

        <div className="container relative px-4 py-16 sm:py-24 md:py-32">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-4xl mx-auto">
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-red-500/10 border-2 border-red-400 mb-4 sm:mb-6">
              <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-red-500" />
              <span className="text-xs sm:text-sm font-bold text-red-600">Level Up Your Skills</span>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-4 sm:mb-6">
              Learn Like You're <span className="bg-gradient-to-r from-red-500 via-orange-500 to-green-500 bg-clip-text text-transparent">Playing a Game!</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-sm sm:text-base md:text-lg text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto">
              Master new skills through interactive quests, earn XP, unlock achievements, and compete with learners worldwide. Learning has never been this fun!
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-bold px-6 sm:px-8 h-10 sm:h-12 text-sm sm:text-base" asChild>
                <Link href="/courses"><Play className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />Start Your Quest</Link>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto border-2 border-red-500 text-red-600 hover:bg-red-500 hover:text-white font-bold px-6 sm:px-8 h-10 sm:h-12 text-sm sm:text-base" asChild>
                <Link href="/auth"><Gamepad2 className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />Create Account</Link>
              </Button>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-10 sm:mt-16">
              {stats.map((stat, index) => (
                <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + index * 0.1 }} className="text-center p-3 sm:p-4 bg-card/50 rounded-xl border-2">
                  <div className="text-2xl sm:text-3xl mb-1">{stat.icon}</div>
                  <div className="text-xl sm:text-2xl font-black text-red-600">{stat.value}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-16 md:py-24 bg-gradient-to-b from-transparent via-green-500/5 to-transparent">
        <div className="container px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-3 sm:mb-4">
              Why Learn With <span className="text-red-500">QuestMario</span>?
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">We've transformed learning into an engaging game-like experience</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {features.map((feature, index) => (
              <motion.div key={feature.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-2 hover:border-red-400/40 card-mario rounded-xl sm:rounded-2xl">
                  <CardContent className="p-4 sm:p-6 text-center">
                    <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">{feature.icon}</div>
                    <h3 className="text-base sm:text-lg font-bold mb-2 text-red-600">{feature.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Course */}
      <section className="py-12 sm:py-16 md:py-24">
        <div className="container px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-3 sm:mb-4">Featured Quests</h2>
            <p className="text-sm sm:text-base text-muted-foreground">Start your learning journey with our most popular courses</p>
          </motion.div>

          <div className="mb-8 sm:mb-12">
            <FeaturedCourse course={featuredCourses[0]} />
          </div>

          {/* Course Grid */}
          <div className="mb-6 sm:mb-8">
            <Tabs defaultValue="all" className="w-full">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 sm:mb-8">
                <TabsList className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 h-auto p-1">
                  {categories.map((category) => (
                    <TabsTrigger key={category} value={category.toLowerCase()} onClick={() => setSelectedCategory(category)} className="data-[state=active]:bg-red-500 data-[state=active]:text-white font-bold text-xs sm:text-sm py-2">
                      {category}
                    </TabsTrigger>
                  ))}
                </TabsList>

                <div className="relative w-full md:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search courses..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-9 border-2 focus:border-red-400" />
                </div>
              </div>

              <TabsContent value="all" className="mt-0">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {filteredCourses.slice(1).map((course, index) => (
                    <motion.div key={course.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
                      <CourseCard {...course} />
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <div className="text-center">
            <Button variant="outline" size="lg" className="border-2 border-red-500 text-red-600 hover:bg-red-500 hover:text-white font-bold px-6 sm:px-8" asChild>
              <Link href="/courses">View All Courses<ChevronRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-24 bg-gradient-to-br from-red-500 via-orange-500 to-green-500">
        <div className="container px-4 text-center text-white">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-3 sm:mb-4">Ready to Start Your Adventure?</h2>
            <p className="text-sm sm:text-base md:text-lg text-white/90 mb-6 sm:mb-8 max-w-2xl mx-auto">Join thousands of learners who are leveling up their skills every day. Sign up now and get your first course free!</p>
            <Button size="lg" className="bg-white text-red-600 hover:bg-white/90 font-bold px-6 sm:px-8 h-10 sm:h-12 text-sm sm:text-base" asChild>
              <Link href="/auth"><Sword className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />Begin Your Journey</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 sm:py-12 border-t-4 border-red-500">
        <div className="container px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center">
                <Gamepad2 className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
              </div>
              <span className="text-lg sm:text-xl font-black text-red-600">QuestMario</span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground">© 2024 QuestMario. All rights reserved. Made with ❤️ for learners!</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
