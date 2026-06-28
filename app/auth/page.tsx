"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { signIn, signUp, sendVerificationEmail } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Gamepad2, Mail, Lock, User, ArrowRight, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

export default function AuthPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [verificationSent, setVerificationSent] = useState(false);
  const [verificationEmail, setVerificationEmail] = useState("");
  const [resendLoading, setResendLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      const { data, error } = await signIn.email({ email, password });
      if (error) { setError(error.message || "Failed to sign in"); } else { router.push("/dashboard"); }
    } catch (err) { setError("Failed to sign in"); } finally { setLoading(false); }
  };

  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      const { data, error } = await signUp.email({ name, email, password });
      if (error) { setError(error.message || "Failed to create account"); } else { setVerificationEmail(email); setVerificationSent(true); }
    } catch (err) { setError("Failed to create account"); } finally { setLoading(false); }
  };

  const handleResendVerification = async () => {
    if (!verificationEmail) return;
    setResendLoading(true);
    setError("");
    setSuccess("");
    try {
      const { error } = await sendVerificationEmail({ email: verificationEmail });
      if (error) { setError(error.message || "Failed to resend verification email"); } else { setSuccess("Verification email sent successfully!"); }
    } catch (err) { setError("Failed to resend verification email"); } finally { setResendLoading(false); }
  };

  if (verificationSent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-500/10 via-transparent to-green-500/10 p-4">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-md">
          <Card className="border-2 border-red-400/40">
            <CardHeader className="text-center">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring" }} className="mx-auto w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl flex items-center justify-center mb-4">
                <Mail className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
              </motion.div>
              <CardTitle className="text-xl sm:text-2xl font-black text-red-600">Check Your Email</CardTitle>
              <CardDescription>We've sent a verification link to <span className="font-semibold text-foreground">{verificationEmail}</span></CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-muted rounded-lg text-center"><p className="text-sm text-muted-foreground">Click the link in the email to verify your account and start your learning adventure!</p></div>
              {success && (<motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 p-3 bg-green-500/10 text-green-600 rounded-lg"><CheckCircle className="h-5 w-5" /><span className="text-sm font-medium">{success}</span></motion.div>)}
              {error && (<motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 p-3 bg-red-500/10 text-red-500 rounded-lg"><AlertCircle className="h-5 w-5" /><span className="text-sm font-medium">{error}</span></motion.div>)}
              <div className="flex gap-3 flex-col sm:flex-row">
                <Button variant="outline" className="flex-1 border-2" onClick={() => { setVerificationSent(false); setSuccess(""); setError(""); }}>Back</Button>
                <Button className="flex-1 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 font-bold" onClick={handleResendVerification} disabled={resendLoading}>{resendLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Mail className="h-4 w-4 mr-2" />Resend Email</>}</Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Side - Form */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="w-full max-w-md">
          <Link href="/" className="flex items-center gap-2 mb-6 sm:mb-8">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center">
              <Gamepad2 className="h-6 w-6 sm:h-7 sm:w-7 text-white" />
            </div>
            <span className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent">QuestMario</span>
          </Link>

          <h1 className="text-2xl sm:text-3xl font-black mb-2">Welcome Back, Player!</h1>
          <p className="text-muted-foreground mb-6 sm:mb-8">Sign in to continue your learning adventure</p>

          <Tabs defaultValue="signin" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6 p-1">
              <TabsTrigger value="signin" className="font-bold text-sm sm:text-base">Sign In</TabsTrigger>
              <TabsTrigger value="signup" className="font-bold text-sm sm:text-base">Create Account</TabsTrigger>
            </TabsList>

            <TabsContent value="signin">
              <form onSubmit={handleSignIn} className="space-y-4">
                <div className="space-y-2"><Label htmlFor="signin-email">Email</Label><div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input id="signin-email" name="email" type="email" placeholder="you@example.com" className="pl-10 border-2 focus:border-red-400" required /></div></div>
                <div className="space-y-2"><Label htmlFor="signin-password">Password</Label><div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input id="signin-password" name="password" type="password" placeholder="••••••••" className="pl-10 border-2 focus:border-red-400" required /></div></div>
                {error && (<motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-3 bg-red-500/10 text-red-500 rounded-lg flex items-center gap-2"><AlertCircle className="h-4 w-4" /><span className="text-sm font-medium">{error}</span></motion.div>)}
                <Button type="submit" className="w-full h-10 sm:h-12 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 font-bold text-sm sm:text-base" disabled={loading}>{loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><ArrowRight className="ml-2 h-4 w-4" />Sign In</>}</Button>
              </form>
            </TabsContent>

            <TabsContent value="signup">
              <form onSubmit={handleSignUp} className="space-y-4">
                <div className="space-y-2"><Label htmlFor="signup-name">Name</Label><div className="relative"><User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input id="signup-name" name="name" type="text" placeholder="Your name" className="pl-10 border-2 focus:border-red-400" required /></div></div>
                <div className="space-y-2"><Label htmlFor="signup-email">Email</Label><div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input id="signup-email" name="email" type="email" placeholder="you@example.com" className="pl-10 border-2 focus:border-red-400" required /></div></div>
                <div className="space-y-2"><Label htmlFor="signup-password">Password</Label><div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input id="signup-password" name="password" type="password" placeholder="••••••••" className="pl-10 border-2 focus:border-red-400" required minLength={8} /></div></div>
                {error && (<motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-3 bg-red-500/10 text-red-500 rounded-lg flex items-center gap-2"><AlertCircle className="h-4 w-4" /><span className="text-sm font-medium">{error}</span></motion.div>)}
                <Button type="submit" className="w-full h-10 sm:h-12 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 font-bold text-sm sm:text-base" disabled={loading}>{loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><ArrowRight className="ml-2 h-4 w-4" />Create Account</>}</Button>
                <p className="text-xs text-muted-foreground text-center">By creating an account, you agree to our Terms of Service.</p>
              </form>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>

      {/* Right Side - Decorative */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-red-500 via-orange-500 to-green-500 items-center justify-center p-8">
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="text-center text-white max-w-md">
          <div className="text-6xl sm:text-7xl lg:text-8xl mb-6 sm:mb-8">🎮</div>
          <h2 className="text-2xl sm:text-3xl font-black mb-4">Level Up Your Skills</h2>
          <p className="text-base sm:text-lg text-white/90 mb-6 sm:mb-8">Join thousands of learners who are mastering new skills through our gamified learning platform.</p>
          <div className="flex justify-center gap-6 sm:gap-8">
            <div className="text-center"><div className="text-2xl sm:text-3xl font-black">50K+</div><div className="text-sm text-white/70">Players</div></div>
            <div className="text-center"><div className="text-2xl sm:text-3xl font-black">200+</div><div className="text-sm text-white/70">Quests</div></div>
            <div className="text-center"><div className="text-2xl sm:text-3xl font-black">10M+</div><div className="text-sm text-white/70">XP Earned</div></div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
