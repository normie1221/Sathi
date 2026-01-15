import { NextRequest, NextResponse } from 'next/server';
import { asyncHandler, NotFoundError } from '@/lib/errors';
import { requireAuth } from '@/lib/auth';
import prisma from '@/lib/prisma';
import logger from '@/lib/logger';

// Complete interview session
export const POST = asyncHandler(
  requireAuth(async (req: NextRequest, user, { params }: { params: { sessionId: string } }) => {
    // Verify session belongs to user
    const session = await prisma.interviewSession.findUnique({
      where: {
        id: params.sessionId,
        userId: user.userId,
      },
      include: {
        responses: true,
      },
    });

    if (!session) {
      throw new NotFoundError('Session not found');
    }

    // Calculate basic score (you can implement more sophisticated scoring)
    const totalResponses = session.responses.length;
    const avgScore = totalResponses > 0 
      ? session.responses.reduce((sum: number, r: any) => sum + (r.score || 0), 0) / totalResponses 
      : 0;

    // Update session
    const updatedSession = await prisma.interviewSession.update({
      where: {
        id: params.sessionId,
      },
      data: {
        status: 'COMPLETED',
        completedAt: new Date(),
        score: avgScore,
        feedback: 'Interview completed successfully', // Can be enhanced with AI feedback
      },
    });

    logger.info(`Interview session completed: ${params.sessionId}`);

    return NextResponse.json({
      message: 'Interview session completed',
      session: updatedSession,
    });
  })
);
