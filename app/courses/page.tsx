"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { GameHeader } from "@/components/game/game-header";
import { CourseCard } from "@/components/game/course-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Filter,
  Grid3X3,
  List,
  SlidersHorizontal,
  ChevronRight,
  Sparkles,
} from "lucide-react";

// Mock data
const allCourses = [
  {
    id: "1",
    title: "Game Development Fundamentals",
    slug: "game-dev-fundamentals",
    description: "Learn the core principles of game development, from concept to playable prototype.",
    thumbnail: "",
    difficulty: "beginner" as const,
    category: "Game Development",
    duration: 480,
    totalXp: 2500,
    price: 0,
    enrolledCount: 12543,
    rating: 4.8,
  },
  {
    id: "2",
    title: "Advanced JavaScript Quest",
    slug: "advanced-js-quest",
    description: "Master JavaScript from intermediate to advanced level. Build real-world projects.",
    thumbnail: "",
    difficulty: "intermediate" as const,
    category: "Web Development",
    duration: 600,
    totalXp: 3000,
    price: 0,
    enrolledCount: 8932,
    rating: 4.9,
  },
  {
    id: "3",
    title: "Python Data Wizard",
    slug: "python-data-wizard",
    description: "Become a data wizard with Python! Learn pandas, numpy, and data visualization.",
    thumbnail: "",
    difficulty: "beginner" as const,
    category: "Data Science",
    duration: 420,
    totalXp: 2000,
    price: 0,
    enrolledCount: 15678,
    rating: 4.7,
  },
  {
    id: "4",
    title: "UI/UX Design Mastery",
    slug: "ui-ux-design-mastery",
    description: "Design beautiful user interfaces and experiences. Learn Figma and design systems.",
    thumbnail: "",
    difficulty: "beginner" as const,
    category: "Design",
    duration: 360,
    totalXp: 1800,
    price: 299000,
    enrolledCount: 6234,
    rating: 4.6,
  },
  {
    id: "5",
    title: "React & Next.js Pro",
    slug: "react-nextjs-pro",
    description: "Build production-ready applications with React and Next.js. Server components and API routes.",
    thumbnail: "",
    difficulty: "advanced" as const,
    category: "Web Development",
    duration: 720,
    totalXp: 3500,
    price: 399000,
    enrolledCount: 7821,
    rating: 4.9,
  },
  {
    id: "6",
    title: "Mobile App Development",
    slug: "mobile-app-dev",
    description: "Create stunning mobile apps for iOS and Android using React Native.",
    thumbnail: "",
    difficulty: "intermediate" as const,
    category: "Mobile Development",
    duration: 540,
    totalXp: 2800,
    price: 349000,
    enrolledCount: 5123,
    rating: 4.7,
  },
  {
    id: "7",
    title: "Unity 3D Game Engine Masterclass",
    slug: "unity-3d-masterclass",
    description: "Build professional 3D games with Unity. From basics to advanced game mechanics.",
    thumbnail: "",
    difficulty: "intermediate" as const,
    category: "Game Development",
    duration: 900,
    totalXp: 4500,
    price: 499000,
    enrolledCount: 4532,
    rating: 4.8,
  },
  {
    id: "8",
    title: "Machine Learning Fundamentals",
    slug: "ml-fundamentals",
    description: "Dive into machine learning with Python, scikit-learn, and neural networks.",
    thumbnail: "",
    difficulty: "advanced" as const,
    category: "Data Science",
    duration: 840,
    totalXp: 4000,
    price: 449000,
    enrolledCount: 6789,
    rating: 4.7,
  },
  {
    id: "9",
    title: "Blender 3D Modeling Complete Guide",
    slug: "blender-3d-modeling",
    description: "Master 3D modeling, animation, and rendering with Blender from scratch.",
    thumbnail: "",
    difficulty: "beginner" as const,
    category: "Design",
    duration: 660,
    totalXp: 3200,
    price: 379000,
    enrolledCount: 3456,
    rating: 4.9,
  },
];

const categories = [
  { name: "All", count: allCourses.length, icon: "🎮" },
  { name: "Game Development", count: 2, icon: "🎯" },
  { name: "Web Development", count: 2, icon: "🌐" },
  { name: "Data Science", count: 2, icon: "📊" },
  { name: "Design", count: 2, icon: "🎨" },
  { name: "Mobile Development", count: 1, icon: "📱" },
];

const difficulties = ["All", "Beginner", "Intermediate", "Advanced"];

export default function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredCourses = allCourses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || course.category === selectedCategory;
    const matchesDifficulty =
      selectedDifficulty === "All" ||
      course.difficulty.toLowerCase() === selectedDifficulty.toLowerCase();
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <GameHeader />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-violet-600/10 via-transparent to-indigo-600/10">
        <div className="container px-4 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Explore Our <span className="text-primary">Quests</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Choose from hundreds of courses designed to help you level up your skills.
              Each course is a unique adventure!
            </p>

            {/* Search */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search for courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 text-lg"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="sticky top-24 space-y-6">
              {/* Categories */}
              <div>
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  Categories
                </h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.name}
                      onClick={() => setSelectedCategory(category.name)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors
                        ${
                          selectedCategory === category.name
                            ? "bg-primary text-white"
                            : "hover:bg-muted"
                        }
                      `}
                    >
                      <span className="flex items-center gap-2">
                        <span>{category.icon}</span>
                        <span className="text-sm">{category.name}</span>
                      </span>
                      <Badge variant="secondary" className="text-xs">
                        {category.count}
                      </Badge>
                    </button>
                  ))}
                </div>
              </div>

              {/* Difficulty */}
              <div>
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4" />
                  Difficulty
                </h3>
                <div className="flex flex-wrap gap-2">
                  {difficulties.map((diff) => (
                    <button
                      key={diff}
                      onClick={() => setSelectedDifficulty(diff)}
                      className={`px-3 py-1.5 rounded-full text-sm transition-colors
                        ${
                          selectedDifficulty === diff
                            ? "bg-primary text-white"
                            : "bg-muted hover:bg-muted/80"
                        }
                      `}
                    >
                      {diff}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Course Grid */}
          <main className="flex-1">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-muted-foreground">
                Showing {filteredCourses.length} courses
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="icon"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="icon"
                  onClick={() => setViewMode("list")}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Results */}
            {filteredCourses.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-bold mb-2">No courses found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search or filters
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("All");
                    setSelectedDifficulty("All");
                  }}
                >
                  Clear Filters
                </Button>
              </motion.div>
            ) : (
              <div
                className={
                  viewMode === "grid"
                    ? "grid md:grid-cols-2 xl:grid-cols-3 gap-6"
                    : "space-y-4"
                }
              >
                {filteredCourses.map((course, index) => (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <CourseCard {...course} />
                  </motion.div>
                ))}
              </div>
            )}
          </main>
        </div>
      </section>
    </div>
  );
}
