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

export interface Course {
  id: string;
  title: string;
  category: 'python' | 'ai' | 'telegram' | 'game';
  description: string;
  longDescription: string;
  level: 'beginner' | 'intermediate' | 'advanced';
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
  type: 'video' | 'coding' | 'quiz';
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
  status: 'success' | 'failed';
  personaName: string;
}
