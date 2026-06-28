"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Gamepad2, CheckCircle, AlertCircle, Loader2, Crown } from "lucide-react";

export default function SetupAdminPage() {
  const [formData, setFormData] = useState({ name: "Admin Mario", email: "admin@questmario.com", password: "Admin123!" });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ success?: boolean; message?: string; error?: string; credentials?: { email: string; password: string } } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/admin/create-admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setResult({ success: true, message: data.message, credentials: { email: formData.email, password: formData.password } });
      } else {
        setResult({ error: data.error || "Failed to create admin user" });
      }
    } catch (err) {
      setResult({ error: "An unexpected error occurred" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-500/10 via-transparent to-green-500/10 p-4">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-md">
        <Card className="border-2 border-red-400/40">
          <CardHeader className="text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring" }} className="mx-auto w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl flex items-center justify-center mb-4">
              <Crown className="h-8 w-8 text-white" />
            </motion.div>
            <CardTitle className="text-2xl font-black text-red-600">Admin Account Setup</CardTitle>
            <CardDescription>Create your admin account for QuestMario</CardDescription>
          </CardHeader>
          <CardContent>
            {!result ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="border-2 focus:border-red-400" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="border-2 focus:border-red-400" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" type="password" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} className="border-2 focus:border-red-400" required minLength={8} />
                </div>
                <Button type="submit" className="w-full h-12 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 font-bold" disabled={loading}>
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Create Admin Account"}
                </Button>
              </form>
            ) : result.success ? (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                <div className="flex items-center gap-2 p-4 bg-green-500/10 text-green-600 rounded-lg">
                  <CheckCircle className="h-5 w-5" />
                  <span className="font-medium">{result.message}</span>
                </div>
                <div className="p-4 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg text-white">
                  <h3 className="font-bold mb-3">🎮 Admin Credentials</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span>Email:</span><span className="font-mono font-bold">{result.credentials?.email}</span></div>
                    <div className="flex justify-between"><span>Password:</span><span className="font-mono font-bold">{result.credentials?.password}</span></div>
                  </div>
                </div>
                <Button className="w-full h-12 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 font-bold" asChild>
                  <a href="/auth">Go to Login Page</a>
                </Button>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                <div className="flex items-center gap-2 p-4 bg-red-500/10 text-red-500 rounded-lg">
                  <AlertCircle className="h-5 w-5" />
                  <span className="font-medium">{result.error}</span>
                </div>
                <Button variant="outline" className="w-full border-2" onClick={() => setResult(null)}>Try Again</Button>
              </motion.div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
