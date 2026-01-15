import { z } from 'zod';

// Interview schemas
export const createInterviewSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  type: z.enum(['TECHNICAL', 'BEHAVIORAL', 'SYSTEM_DESIGN', 'CODING']),
  difficulty: z.enum(['EASY', 'MEDIUM', 'HARD']),
  duration: z.number().min(15).max(180), // 15 mins to 3 hours
});

export const interviewResponseSchema = z.object({
  interviewId: z.string().uuid(),
  questionId: z.string().uuid(),
  answer: z.string().min(1, 'Answer is required'),
  timeSpent: z.number().min(0),
});

// Question schemas
export const createQuestionSchema = z.object({
  text: z.string().min(10, 'Question must be at least 10 characters'),
  type: z.enum(['TECHNICAL', 'BEHAVIORAL', 'SYSTEM_DESIGN', 'CODING']),
  difficulty: z.enum(['EASY', 'MEDIUM', 'HARD']),
  expectedAnswer: z.string().optional(),
  rubric: z.array(z.string()).optional(),
});

export type CreateInterview = z.infer<typeof createInterviewSchema>;
export type InterviewResponse = z.infer<typeof interviewResponseSchema>;
export type CreateQuestion = z.infer<typeof createQuestionSchema>;
