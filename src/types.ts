export interface Persona {
  id: 'danial' | 'sara';
  name: string;
  age: number;
  role: string;
  avatar: string;
  bio: string;
  streak: number;
  xp: number;
  level: string;
  activeCourseId: string;
}

export type CourseCategory = 'python' | 'ai' | 'telegram' | 'game';
export type CourseLevel = 'beginner' | 'intermediate' | 'advanced';
export type LessonType = 'video' | 'coding' | 'quiz';
export type TransactionStatus = 'success' | 'failed';

export const COURSE_LEVEL_LABELS: Record<CourseLevel, string> = {
  beginner: 'مقدماتی',
  intermediate: 'متوسط',
  advanced: 'پیشرفته'
};

export const TRANSACTION_STATUS_LABELS: Record<TransactionStatus, string> = {
  success: 'موفق',
  failed: 'ناموفق'
};

export interface Course {
  id: string;
  title: string;
  category: CourseCategory;
  description: string;
  longDescription: string;
  level: CourseLevel;
  duration: string;
  lessonsCount: number;
  rating: number;
  studentsCount: number;
  image: string;
  instructor: string;
  badge?: string;
  tags: string[];
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  duration: string;
  videoUrl?: string;
  completed: boolean;
  type: LessonType;
  contentSnippet?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  isRecommended?: boolean;
  badge?: string;
  features: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  codeSnippet?: string;
}

export interface Transaction {
  id: string;
  planName: string;
  amount: string;
  date: string;
  status: TransactionStatus;
  personaName: string;
}
