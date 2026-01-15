import { NextRequest, NextResponse } from 'next/server';
import { asyncHandler } from '@/lib/errors';
import { requireAuth } from '@/lib/auth';
import prisma from '@/lib/prisma';

// Get user's interview sessions with analytics
export const GET = asyncHandler(
  requireAuth(async (req: NextRequest, user) => {
    try {
      const sessions = await prisma.interviewSession.findMany({
        where: {
          userId: user.userId,
        },
        include: {
          interview: {
            select: {
              title: true,
              type: true,
              difficulty: true,
            },
          },
          _count: {
            select: {
              responses: true,
            },
          },
        },
        orderBy: {
          startedAt: 'desc',
        },
      });

      // Calculate statistics
      const completedSessions = sessions.filter((s: any) => s.status === 'COMPLETED');
      const avgScore = completedSessions.length > 0
        ? completedSessions.reduce((sum: number, s: any) => sum + (s.score || 0), 0) / completedSessions.length
        : 0;

      const stats = {
        totalSessions: sessions.length,
        completedSessions: completedSessions.length,
        inProgressSessions: sessions.filter((s: any) => s.status === 'IN_PROGRESS').length,
        averageScore: Math.round(avgScore * 100) / 100,
      };

      return NextResponse.json({
        sessions,
        stats,
      });
    } catch (error: any) {
      console.error('Error fetching sessions:', error);
      return NextResponse.json(
        { error: 'Failed to fetch sessions', details: error.message },
        { status: 500 }
      );
    }
  })
);
