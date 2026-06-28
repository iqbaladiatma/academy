"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { GameHeader } from "@/components/game/game-header";
import { AdminStatsCard } from "@/components/game/course-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Users, BookOpen, DollarSign, TrendingUp, Plus, Edit, Trash2, Eye, Settings, BarChart3, CreditCard, Award, ChevronRight, Search, MoreVertical } from "lucide-react";

const stats = [
  { title: "Total Users", value: "12,543", change: "+12%", icon: "👥", color: "violet" as const },
  { title: "Active Courses", value: "156", change: "+5", icon: "📚", color: "blue" as const },
  { title: "Revenue (IDR)", value: "Rp 125M", change: "+23%", icon: "💰", color: "green" as const },
  { title: "Completion Rate", value: "78%", change: "+3%", icon: "🎯", color: "amber" as const },
];

const recentUsers = [
  { id: "1", name: "Mario Player", email: "mario@example.com", level: 5, joinedAt: "2 hours ago", status: "active" },
  { id: "2", name: "Luigi Fan", email: "luigi@example.com", level: 12, joinedAt: "5 hours ago", status: "active" },
  { id: "3", name: "Peach User", email: "peach@example.com", level: 3, joinedAt: "1 day ago", status: "active" },
  { id: "4", name: "Toad Admin", email: "toad@example.com", level: 8, joinedAt: "2 days ago", status: "inactive" },
  { id: "5", name: "Yoshi Learner", email: "yoshi@example.com", level: 15, joinedAt: "3 days ago", status: "active" },
];

const recentPayments = [
  { id: "PAY001", user: "Mario Player", course: "Game Dev Fundamentals", amount: 299000, method: "Xendit", status: "completed", date: "2 hours ago" },
  { id: "PAY002", user: "Luigi Fan", course: "React & Next.js Pro", amount: 399000, method: "Crypto", status: "completed", date: "5 hours ago" },
  { id: "PAY003", user: "Peach User", course: "UI/UX Design", amount: 299000, method: "Xendit", status: "pending", date: "1 day ago" },
  { id: "PAY004", user: "Toad Admin", course: "Python Data Wizard", amount: 0, method: "Free", status: "completed", date: "2 days ago" },
];

const courseList = [
  { id: "1", title: "Game Development Fundamentals", students: 12543, rating: 4.8, price: 0, status: "published" },
  { id: "2", title: "Advanced JavaScript Quest", students: 8932, rating: 4.9, price: 0, status: "published" },
  { id: "3", title: "Python Data Wizard", students: 15678, rating: 4.7, price: 0, status: "published" },
  { id: "4", title: "UI/UX Design Mastery", students: 6234, rating: 4.6, price: 299000, status: "published" },
  { id: "5", title: "React & Next.js Pro", students: 7821, rating: 4.9, price: 399000, status: "published" },
];

export default function AdminPage() {
  const { data: session } = useSession();
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) {
    return (<div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-500" /></div>);
  }

  if (session?.user?.role !== "admin") {
    return (<div className="min-h-screen flex items-center justify-center p-4"><Card className="max-w-md"><CardContent className="p-8 text-center"><div className="text-6xl mb-4">🔒</div><h1 className="text-2xl font-black mb-2">Access Denied</h1><p className="text-muted-foreground">You don't have permission to access this page.</p></CardContent></Card></div>);
  }

  return (
    <div className="min-h-screen bg-background">
      <GameHeader showStats={false} />

      <div className="container px-4 py-6 sm:py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 sm:mb-8">
          <div><h1 className="text-2xl sm:text-3xl font-black">Admin Dashboard</h1><p className="text-muted-foreground text-sm sm:text-base">Manage your platform and track performance</p></div>
          <div className="flex gap-2 flex-wrap"><Button variant="outline" asChild><Link href="/"><Eye className="h-4 w-4 mr-2" />View Site</Link></Button><Button className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600"><Plus className="h-4 w-4 mr-2" />Add Course</Button></div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">{stats.map((stat) => (<AdminStatsCard key={stat.title} {...stat} />))}</motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-6 p-1 flex-wrap"><TabsTrigger value="overview" className="font-bold"><BarChart3 className="h-4 w-4 mr-2" />Overview</TabsTrigger><TabsTrigger value="courses" className="font-bold"><BookOpen className="h-4 w-4 mr-2" />Courses</TabsTrigger><TabsTrigger value="users" className="font-bold"><Users className="h-4 w-4 mr-2" />Users</TabsTrigger><TabsTrigger value="payments" className="font-bold"><CreditCard className="h-4 w-4 mr-2" />Payments</TabsTrigger></TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card className="border-2 border-red-400/30 rounded-xl"><CardHeader><CardTitle>Quick Actions</CardTitle></CardHeader><CardContent><div className="grid grid-cols-2 gap-3 sm:gap-4">{[ { icon: Plus, label: "Add Course" }, { icon: Users, label: "Manage Users" }, { icon: Award, label: "Create Achievement" }, { icon: Settings, label: "Platform Settings" }].map((action, i) => (<Button key={i} variant="outline" className="h-16 sm:h-20 flex-col gap-2 border-2 hover:border-red-400"><action.icon className="h-5 w-5 sm:h-6 sm:w-6 text-red-500" /><span className="text-xs sm:text-sm font-bold">{action.label}</span></Button>))}</div></CardContent></Card>
                <Card className="border-2 border-green-400/30 rounded-xl"><CardHeader><CardTitle>Platform Performance</CardTitle></CardHeader><CardContent><div className="space-y-4">{[{ label: "Daily Active Users", value: "2,543" }, { label: "Lessons Completed Today", value: "8,921" }, { label: "Quizzes Passed", value: "94%" }, { label: "Avg. Session Duration", value: "45 min" }].map((item, i) => (<div key={i} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"><span className="text-sm text-muted-foreground">{item.label}</span><span className="font-bold text-red-600">{item.value}</span></div>))}</div></CardContent></Card>
              </div>
            </TabsContent>

            <TabsContent value="courses" className="space-y-6">
              <Card className="border-2 border-red-400/30 rounded-xl"><CardHeader><div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"><CardTitle>All Courses</CardTitle><div className="flex items-center gap-2"><Input placeholder="Search courses..." className="w-full sm:w-64 border-2" /><Button className="bg-red-500"><Search className="h-4 w-4" /></Button></div></div></CardHeader><CardContent><div className="space-y-4">{courseList.map((course) => (<div key={course.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border-2 rounded-lg hover:bg-muted/50 transition-colors gap-4"><div className="flex items-center gap-3 sm:gap-4"><div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center text-white text-lg sm:text-xl flex-shrink-0">📚</div><div className="min-w-0"><h4 className="font-bold truncate text-sm sm:text-base">{course.title}</h4><div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground"><span>{(course.students || 0).toLocaleString()} students</span><span>⭐ {course.rating}</span><span>{course.price === 0 ? "Free" : `Rp ${course.price.toLocaleString()}`}</span></div></div></div><div className="flex items-center gap-2 flex-wrap"><Badge variant={course.status === "published" ? "default" : "secondary"} className="bg-green-500">{course.status}</Badge><Button variant="ghost" size="icon" className="h-8 w-8"><Edit className="h-4 w-4" /></Button><Button variant="ghost" size="icon" className="h-8 w-8 text-red-500"><Trash2 className="h-4 w-4" /></Button></div></div>))}</div></CardContent></Card>
            </TabsContent>

            <TabsContent value="users" className="space-y-6">
              <Card className="border-2 border-red-400/30 rounded-xl"><CardHeader><div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"><CardTitle>Recent Users</CardTitle><div className="flex items-center gap-2"><Input placeholder="Search users..." className="w-full sm:w-64 border-2" /><Button className="bg-red-500"><Search className="h-4 w-4" /></Button></div></div></CardHeader><CardContent><div className="space-y-4">{recentUsers.map((user) => (<div key={user.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border-2 rounded-lg hover:bg-muted/50 transition-colors gap-4"><div className="flex items-center gap-3"><div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">{user.name.charAt(0)}</div><div><h4 className="font-bold text-sm sm:text-base">{user.name}</h4><p className="text-xs sm:text-sm text-muted-foreground">{user.email}</p></div></div><div className="flex items-center gap-3 sm:gap-6 flex-wrap"><div className="text-center"><p className="text-xs text-muted-foreground">Level</p><p className="font-bold text-red-600">{user.level}</p></div><div className="text-center"><p className="text-xs text-muted-foreground">Joined</p><p className="font-bold">{user.joinedAt}</p></div><Badge variant={user.status === "active" ? "default" : "secondary"} className={user.status === "active" ? "bg-green-500" : ""}>{user.status}</Badge><Button variant="ghost" size="icon" className="h-8 w-8"><MoreVertical className="h-4 w-4" /></Button></div></div>))}</div></CardContent></Card>
            </TabsContent>

            <TabsContent value="payments" className="space-y-6">
              <Card className="border-2 border-green-400/30 rounded-xl"><CardHeader><CardTitle>Recent Payments</CardTitle></CardHeader><CardContent><div className="space-y-4">{recentPayments.map((payment) => (<div key={payment.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border-2 rounded-lg hover:bg-muted/50 transition-colors gap-4"><div className="min-w-0"><p className="font-bold text-sm sm:text-base">{payment.id}</p><p className="text-xs sm:text-sm text-muted-foreground truncate">{payment.user} • {payment.course}</p></div><div className="flex items-center gap-3 sm:gap-4 flex-wrap"><div className="text-right"><p className="font-bold text-sm sm:text-base">{payment.amount === 0 ? "Free" : `Rp ${payment.amount.toLocaleString()}`}</p><p className="text-xs text-muted-foreground">{payment.method}</p></div><Badge variant={payment.status === "completed" ? "default" : payment.status === "pending" ? "secondary" : "destructive"} className={payment.status === "completed" ? "bg-green-500" : ""}>{payment.status}</Badge><span className="text-xs sm:text-sm text-muted-foreground">{payment.date}</span></div></div>))}</div></CardContent></Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}
