// API client for course platform

const API_BASE = "/api";

// Generic fetch wrapper
async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: "Unknown error" }));
    throw new Error(error.error || "Request failed");
  }

  return response.json();
}

// ============ COURSES ============
export async function getCourses(params?: { 
  category?: string; 
  difficulty?: string; 
  featured?: boolean;
  search?: string;
}) {
  const searchParams = new URLSearchParams();
  if (params?.category) searchParams.set("category", params.category);
  if (params?.difficulty) searchParams.set("difficulty", params.difficulty);
  if (params?.featured) searchParams.set("featured", "true");
  if (params?.search) searchParams.set("search", params.search);
  
  const query = searchParams.toString();
  return fetchApi<any[]>(`/courses${query ? `?${query}` : ""}`);
}

export async function getCourse(slug: string) {
  return fetchApi<any>(`/courses/${slug}`);
}

export async function getMyCourses() {
  return fetchApi<any[]>("/courses/my");
}

// ============ MODULES & LESSONS ============
export async function getCourseModules(courseId: string) {
  return fetchApi<any[]>(`/courses/${courseId}/modules`);
}

export async function getLesson(lessonId: string) {
  return fetchApi<any>(`/lessons/${lessonId}`);
}

export async function updateLessonProgress(lessonId: string, data: {
  status: string;
  progress: number;
  timeSpent: number;
}) {
  return fetchApi<any>(`/lessons/${lessonId}/progress`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

// ============ QUIZZES ============
export async function getQuiz(quizId: string) {
  return fetchApi<any>(`/quizzes/${quizId}`);
}

export async function startQuizAttempt(quizId: string) {
  return fetchApi<any>(`/quizzes/${quizId}/start`, { method: "POST" });
}

export async function submitQuizAttempt(quizId: string, attemptId: string, answers: Record<string, any>) {
  return fetchApi<any>(`/quizzes/${quizId}/submit`, {
    method: "POST",
    body: JSON.stringify({ attemptId, answers }),
  });
}

export async function getQuizAttempts(quizId: string) {
  return fetchApi<any[]>(`/quizzes/${quizId}/attempts`);
}

// ============ PAYMENTS ============
export async function createPayment(data: {
  courseId: string;
  paymentMethod: string;
  cryptoCurrency?: string;
}) {
  return fetchApi<any>("/payment/create", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function getPaymentStatus(paymentId: string) {
  return fetchApi<any>(`/payment/${paymentId}/status`);
}

export async function getMyPayments() {
  return fetchApi<any[]>("/payment/my");
}

// ============ USER ============
export async function getMyProfile() {
  return fetchApi<any>("/user/profile");
}

export async function updateProfile(data: { name?: string; image?: string }) {
  return fetchApi<any>("/user/profile", {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function getMyStats() {
  return fetchApi<any>("/user/stats");
}

export async function getMyAchievements() {
  return fetchApi<any[]>("/user/achievements");
}

export async function getLeaderboard(type: string = "weekly") {
  return fetchApi<any[]>(`/leaderboard/${type}`);
}

// ============ ADMIN ============
export async function createCourse(data: any) {
  return fetchApi<any>("/admin/courses", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateCourse(courseId: string, data: any) {
  return fetchApi<any>(`/admin/courses/${courseId}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function deleteCourse(courseId: string) {
  return fetchApi<any>(`/admin/courses/${courseId}`, { method: "DELETE" });
}

export async function createModule(courseId: string, data: any) {
  return fetchApi<any>(`/admin/courses/${courseId}/modules`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function createLesson(moduleId: string, data: any) {
  return fetchApi<any>(`/admin/modules/${moduleId}/lessons`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function createQuiz(moduleId: string, data: any) {
  return fetchApi<any>(`/admin/modules/${moduleId}/quizzes`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function getAdminStats() {
  return fetchApi<any>("/admin/stats");
}

export async function getAllUsers() {
  return fetchApi<any[]>("/admin/users");
}

export async function getAllPayments() {
  return fetchApi<any[]>("/admin/payments");
}
