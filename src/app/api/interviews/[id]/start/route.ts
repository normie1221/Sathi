import { NextRequest, NextResponse } from 'next/server';
import { asyncHandler, NotFoundError } from '@/lib/errors';
import { requireAuth } from '@/lib/auth';
import prisma from '@/lib/prisma';
import logger from '@/lib/logger';

// Start an interview session
export const POST = asyncHandler(
  requireAuth(async (req: NextRequest, user, { params }: { params: { id: string } }) => {
    // Verify interview exists
    const interview = await prisma.interview.findUnique({
      where: { id: params.id },
      include: {
        questions: {
          include: {
            question: true,
          },
        },
      },
    });

    if (!interview) {
      throw new NotFoundError('Interview not found');
    }

    // Create interview session
    const session = await prisma.interviewSession.create({
      data: {
        userId: user.userId,
        interviewId: params.id,
        status: 'IN_PROGRESS',
      },
      include: {
        interview: {
          include: {
            questions: {
              include: {
                question: true,
              },
            },
          },
        },
      },
    });

    logger.info(`Interview session started: ${session.id} for user ${user.userId}`);

    return NextResponse.json(
      {
        message: 'Interview session started',
        session,
      },
      { status: 201 }
    );
  })
);
