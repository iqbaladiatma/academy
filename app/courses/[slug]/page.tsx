"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { GameHeader } from "@/components/game/game-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Clock, Users, Star, BookOpen, Play, CheckCircle, ChevronDown,
  ChevronRight, Zap, Trophy, Award, FileText, Video, Code,
} from "lucide-react";

const courseData = {
  id: "1", title: "Game Development Fundamentals", slug: "game-dev-fundamentals",
  description: "Learn the core principles of game development, from concept to playable prototype.",
  difficulty: "beginner", category: "Game Development", duration: 480, totalXp: 2500,
  price: 0, rating: 4.8, enrolledCount: 12543,
  modules: [
    {
      id: "m1", title: "Introduction to Game Development", duration: 45, xpReward: 100,
      lessons: [
        { id: "l1", title: "Welcome to the Course", type: "video", duration: 5, completed: true },
        { id: "l2", title: "What is Game Development?", type: "article", duration: 10, completed: true },
        { id: "l3", title: "Setting Up Unity", type: "video", duration: 15, completed: true },
        { id: "l4", title: "Your First Game Object", type: "interactive", duration: 15, completed: false },
      ],
    },
    {
      id: "m2", title: "C# Programming Basics", duration: 90, xpReward: 200,
      lessons: [
        { id: "l5", title: "Variables and Data Types", type: "video", duration: 20, completed: false },
        { id: "l6", title: "Control Flow", type: "video", duration: 25, completed: false },
        { id: "l7", title: "Functions and Methods", type: "code", duration: 25, completed: false },
      ],
    },
  ],
};

export default function CourseDetailPage() {
  const { data: session } = useSession();
  const [mounted, setMounted] = useState(false);
  const [expandedModules, setExpandedModules] = useState<string[]>(["m1"]);
  const [isEnrolled, setIsEnrolled] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const toggleModule = (moduleId: string) => {
    setExpandedModules((prev) => prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId]);
  };

  const completedLessons = courseData.modules.reduce((acc, m) => acc + m.lessons.filter((l) => l.completed).length, 0);
  const totalLessons = courseData.modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const progress = Math.round((completedLessons / totalLessons) * 100);

  if (!mounted) {
    return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary" /></div>;
  }

  return (
    <div className="min-h-screen bg-background">
      <GameHeader />
      <div className="relative bg-gradient-to-br from-violet-600 to-indigo-700 text-white">
        <div className="absolute inset-0 bg-black/20" />
        <div className="container relative px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <Badge className="bg-white/20 text-white border-white/30 mb-4">{courseData.category}</Badge>
            <h1 className="text-3xl md:text-5xl font-bold mb-4">{courseData.title}</h1>
            <p className="text-lg text-white/80 mb-6">{courseData.description}</p>
            <div className="flex flex-wrap items-center gap-6 mb-8">
              <div className="flex items-center gap-2"><Star className="h-5 w-5 text-yellow-400 fill-yellow-400" /><span className="font-semibold">{courseData.rating}</span></div>
              <div className="flex items-center gap-2"><Users className="h-5 w-5" /><span>{(courseData.enrolledCount || 0).toLocaleString()} enrolled</span></div>
              <div className="flex items-center gap-2"><Clock className="h-5 w-5" /><span>{Math.ceil(courseData.duration / 60)} hours</span></div>
              <div className="flex items-center gap-2"><Zap className="h-5 w-5 text-amber-400" /><span>{courseData.totalXp} XP</span></div>
            </div>
            <Button size="lg" className="bg-white text-violet-600 hover:bg-white/90" onClick={() => setIsEnrolled(true)}>
              <Play className="mr-2 h-5 w-5" />Start Learning Free
            </Button>
          </div>
        </div>
      </div>
      <div className="container px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Tabs defaultValue="curriculum">
              <TabsList>
                <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
                <TabsTrigger value="overview">Overview</TabsTrigger>
              </TabsList>
              <TabsContent value="curriculum" className="mt-6 space-y-4">
                <h2 className="text-xl font-bold">Course Content</h2>
                <p className="text-muted-foreground">{courseData.modules.length} modules • {totalLessons} lessons • {courseData.totalXp} XP</p>
                {courseData.modules.map((module, i) => (
                  <motion.div key={module.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                    <Card>
                      <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => toggleModule(module.id)}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-indigo-500 rounded-lg flex items-center justify-center text-white font-bold">{i + 1}</div>
                            <div><CardTitle className="text-lg">{module.title}</CardTitle><p className="text-sm text-muted-foreground">{module.lessons.length} lessons • {module.duration} min</p></div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary">+{module.xpReward} XP</Badge>
                            {expandedModules.includes(module.id) ? <ChevronDown className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
                          </div>
                        </div>
                      </CardHeader>
                      {expandedModules.includes(module.id) && (
                        <CardContent className="pt-0">
                          <div className="space-y-2">
                            {module.lessons.map((lesson) => (
                              <div key={lesson.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50">
                                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-muted">
                                  {lesson.completed ? <CheckCircle className="h-5 w-5 text-green-500" /> : lesson.type === "video" ? <Video className="h-4 w-4" /> : lesson.type === "article" ? <FileText className="h-4 w-4" /> : <Code className="h-4 w-4" />}
                                </div>
                                <div className="flex-1">
                                  <p className="font-medium">{lesson.title}</p>
                                  <p className="text-sm text-muted-foreground">{lesson.type} • {lesson.duration} min</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      )}
                    </Card>
                  </motion.div>
                ))}
              </TabsContent>
              <TabsContent value="overview" className="mt-6">
                <Card><CardContent className="p-6 prose dark:prose-invert">
                  <h3>What You Will Learn</h3>
                  <ul><li>Master game development fundamentals</li><li>Build your first game</li><li>Write clean C# code</li></ul>
                  <h3>Requirements</h3>
                  <ul><li>No prior experience needed</li><li>A computer with internet</li></ul>
                </CardContent></Card>
              </TabsContent>
            </Tabs>
          </div>
          <div className="lg:col-span-1">
            <Card className="sticky top-24"><CardContent className="p-6">
              <div className="space-y-6">
                <div className="text-center">
                  <div className="text-3xl font-bold">Free</div>
                  <p className="text-muted-foreground">One-time payment</p>
                </div>
                <Button className="w-full" size="lg" onClick={() => setIsEnrolled(true)}>Start Learning Free</Button>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm"><BookOpen className="h-5 w-5 text-primary" /><span>{courseData.modules.length} modules</span></div>
                  <div className="flex items-center gap-3 text-sm"><Clock className="h-5 w-5 text-primary" /><span>{Math.ceil(courseData.duration / 60)} hours</span></div>
                  <div className="flex items-center gap-3 text-sm"><Trophy className="h-5 w-5 text-amber-500" /><span>{courseData.totalXp} XP</span></div>
                </div>
              </div>
            </CardContent></Card>
          </div>
        </div>
      </div>
    </div>
  );
}
