// API Response Types
export interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  message?: string;
  details?: any;
}

// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'USER' | 'ADMIN';
  createdAt: Date;
}

// Interview Types
export type InterviewType = 'TECHNICAL' | 'BEHAVIORAL' | 'SYSTEM_DESIGN' | 'CODING';
export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD';
export type SessionStatus = 'IN_PROGRESS' | 'COMPLETED' | 'ABANDONED';

export interface Interview {
  id: string;
  title: string;
  description?: string;
  type: InterviewType;
  difficulty: Difficulty;
  duration: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Question {
  id: string;
  text: string;
  type: InterviewType;
  difficulty: Difficulty;
  expectedAnswer?: string;
  rubric?: string[];
}

export interface InterviewSession {
  id: string;
  userId: string;
  interviewId: string;
  status: SessionStatus;
  startedAt: Date;
  completedAt?: Date;
  score?: number;
  feedback?: string;
}

export interface Response {
  id: string;
  interviewSessionId: string;
  questionId: string;
  answer: string;
  timeSpent: number;
  score?: number;
  feedback?: string;
  createdAt: Date;
}
