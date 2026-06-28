"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  FileText,
  Code,
  Lightbulb,
  Trophy,
  Zap,
  Volume2,
  VolumeX,
  Maximize,
  Settings,
} from "lucide-react";

interface Lesson {
  id: string;
  title: string;
  description?: string;
  type: "video" | "article" | "interactive" | "code";
  content: string;
  duration: number;
  xpReward: number;
}

interface LearningPlayerProps {
  lessons: Lesson[];
  currentLessonIndex: number;
  onLessonComplete: (lessonId: string, xpEarned: number) => void;
  onNextLesson: () => void;
  onPreviousLesson: () => void;
}

export function LearningPlayer({
  lessons,
  currentLessonIndex,
  onLessonComplete,
  onNextLesson,
  onPreviousLesson,
}: LearningPlayerProps) {
  const currentLesson = lessons[currentLessonIndex];
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const totalProgress = Math.round(((currentLessonIndex + 1) / lessons.length) * 100);

  useEffect(() => {
    setIsCompleted(false);
    setProgress(0);
  }, [currentLessonIndex]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const element = entry.target as HTMLElement;
            const elementProgress = Math.min(
              (element.offsetTop / (contentRef.current?.scrollHeight || 1)) * 100,
              100
            );
            setProgress(elementProgress);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (contentRef.current) {
      const children = contentRef.current.children;
      Array.from(children).forEach((child) => observer.observe(child));
    }

    return () => observer.disconnect();
  }, [currentLesson]);

  const handleMarkComplete = () => {
    setIsCompleted(true);
    onLessonComplete(currentLesson.id, currentLesson.xpReward);
  };

  const renderContent = () => {
    switch (currentLesson.type) {
      case "video":
        return (
          <div className="relative aspect-video bg-black rounded-xl overflow-hidden">
            <iframe
              src={currentLesson.content}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        );

      case "article":
        return (
          <div
            ref={contentRef}
            className="prose prose-lg dark:prose-invert max-w-none space-y-6"
            dangerouslySetInnerHTML={{ __html: currentLesson.content }}
          />
        );

      case "code":
        return (
          <div className="bg-slate-900 rounded-xl p-6 font-mono text-sm overflow-auto">
            <pre className="text-green-400">
              <code>{currentLesson.content}</code>
            </pre>
          </div>
        );

      case "interactive":
        return (
          <div className="bg-gradient-to-br from-violet-500/10 to-indigo-500/10 rounded-xl p-8 text-center">
            <div className="text-6xl mb-4">🎮</div>
            <h3 className="text-xl font-bold mb-2">Interactive Module</h3>
            <p className="text-muted-foreground mb-4">{currentLesson.description}</p>
            <Button className="bg-gradient-to-r from-violet-600 to-indigo-600">
              Start Interactive Exercise
            </Button>
          </div>
        );

      default:
        return <p>Unknown content type</p>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur border-b">
        <div className="container px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Progress */}
            <div className="flex items-center gap-4 flex-1">
              <Progress value={totalProgress} className="flex-1 h-2" />
              <span className="text-sm text-muted-foreground whitespace-nowrap">
                {currentLessonIndex + 1} / {lessons.length}
              </span>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 ml-4">
              <Button variant="ghost" size="icon" onClick={() => setIsMuted(!isMuted)}>
                {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
              </Button>
              <Button variant="ghost" size="icon">
                <Maximize className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Settings className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Lesson Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
              <span>
                {currentLesson.type.charAt(0).toUpperCase() + currentLesson.type.slice(1)}
              </span>
              <span>•</span>
              <span>{currentLesson.duration} min</span>
              <span>•</span>
              <span className="flex items-center gap-1 text-amber-500">
                <Zap className="h-4 w-4" />
                {currentLesson.xpReward} XP
              </span>
            </div>
            <h1 className="text-3xl font-bold">{currentLesson.title}</h1>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            {renderContent()}
          </motion.div>

          {/* Completion & Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="sticky bottom-4"
          >
            <Card className="border-2 bg-background/95 backdrop-blur">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  {/* Left: Navigation */}
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      onClick={onPreviousLesson}
                      disabled={currentLessonIndex === 0}
                    >
                      <ChevronLeft className="h-4 w-4 mr-1" />
                      Previous
                    </Button>
                  </div>

                  {/* Center: Status */}
                  <div className="flex items-center gap-4">
                    {isCompleted ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="flex items-center gap-2 text-green-500"
                      >
                        <CheckCircle className="h-5 w-5" />
                        <span className="font-semibold">Completed!</span>
                        <span className="text-amber-500">+{currentLesson.xpReward} XP</span>
                      </motion.div>
                    ) : (
                      <span className="text-sm text-muted-foreground">
                        Mark as complete to earn XP
                      </span>
                    )}
                  </div>

                  {/* Right: Actions */}
                  <div className="flex items-center gap-2">
                    {!isCompleted && (
                      <Button
                        onClick={handleMarkComplete}
                        className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
                      >
                        <Trophy className="h-4 w-4 mr-2" />
                        Complete Lesson
                      </Button>
                    )}
                    <Button
                      onClick={onNextLesson}
                      disabled={currentLessonIndex === lessons.length - 1}
                      className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700"
                    >
                      Next
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// Quiz Player Component
interface QuizPlayerProps {
  quiz: {
    id: string;
    title: string;
    description?: string;
    timeLimit?: number;
    passingScore: number;
    xpReward: number;
    questions: Array<{
      id: string;
      question: string;
      options: Array<{ id: string; optionText: string }>;
    }>;
  };
  onComplete: (score: number, passed: boolean, xpEarned: number) => void;
  onCancel: () => void;
}

export function QuizPlayer({ quiz, onComplete, onCancel }: QuizPlayerProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(quiz.timeLimit || 0);
  const [startedAt] = useState(Date.now());

  useEffect(() => {
    if (!quiz.timeLimit || showResults) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [quiz.timeLimit, showResults]);

  const handleAnswer = (questionId: string, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const handleSubmit = () => {
    const timeSpent = Math.round((Date.now() - startedAt) / 1000);
    setShowResults(true);

    // Calculate score (this would normally be done server-side)
    let correct = 0;
    // Mock scoring - in real app, compare with correct answers from server
    setTimeout(() => {
      const score = Math.floor(Math.random() * 30) + 70; // Mock score
      const passed = score >= quiz.passingScore;
      onComplete(score, passed, passed ? quiz.xpReward : 0);
    }, 1000);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-900 to-indigo-900 flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center text-white"
        >
          <div className="text-6xl mb-4">🎮</div>
          <h2 className="text-2xl font-bold mb-4">Quiz Complete!</h2>
          <p className="text-white/70">Calculating your score...</p>
        </motion.div>
      </div>
    );
  }

  const question = quiz.questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-900 to-indigo-900">
      {/* Header */}
      <div className="bg-black/20 backdrop-blur">
        <div className="container px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-white font-bold">{quiz.title}</h1>
              <p className="text-white/50 text-sm">
                Question {currentQuestion + 1} of {quiz.questions.length}
              </p>
            </div>
            {quiz.timeLimit && (
              <div
                className={`px-4 py-2 rounded-full text-white font-mono ${
                  timeRemaining < 60 ? "bg-red-500/50" : "bg-white/10"
                }`}
              >
                ⏱ {formatTime(timeRemaining)}
              </div>
            )}
          </div>
          <Progress
            value={((currentQuestion + 1) / quiz.questions.length) * 100}
            className="mt-4 h-1 bg-white/20"
          />
        </div>
      </div>

      {/* Question */}
      <div className="container px-4 py-8">
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          className="max-w-2xl mx-auto"
        >
          <Card className="bg-background">
            <CardContent className="p-6">
              <h2 className="text-xl font-bold mb-6">{question.question}</h2>

              <div className="space-y-3">
                {question.options.map((option, index) => (
                  <button
                    key={option.id}
                    onClick={() => handleAnswer(question.id, option.id)}
                    className={`w-full p-4 rounded-xl text-left transition-all
                      ${
                        answers[question.id] === option.id
                          ? "bg-primary/20 border-2 border-primary"
                          : "bg-muted/50 border-2 border-transparent hover:border-primary/30 hover:bg-primary/10"
                      }
                    `}
                  >
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-bold mr-3">
                      {String.fromCharCode(65 + index)}
                    </span>
                    {option.optionText}
                  </button>
                ))}
              </div>

              <div className="flex justify-between mt-8">
                <Button
                  variant="outline"
                  onClick={() => setCurrentQuestion((prev) => Math.max(0, prev - 1))}
                  disabled={currentQuestion === 0}
                >
                  Previous
                </Button>

                {currentQuestion === quiz.questions.length - 1 ? (
                  <Button
                    onClick={handleSubmit}
                    className="bg-gradient-to-r from-violet-600 to-indigo-600"
                    disabled={Object.keys(answers).length < quiz.questions.length}
                  >
                    Submit Quiz
                  </Button>
                ) : (
                  <Button
                    onClick={() =>
                      setCurrentQuestion((prev) =>
                        Math.min(quiz.questions.length - 1, prev + 1)
                      )
                    }
                    className="bg-gradient-to-r from-violet-600 to-indigo-600"
                  >
                    Next
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
