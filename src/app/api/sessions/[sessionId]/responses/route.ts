import { NextRequest, NextResponse } from 'next/server';
import { asyncHandler, NotFoundError } from '@/lib/errors';
import { requireAuth } from '@/lib/auth';
import { interviewResponseSchema } from '@/lib/validations';
import prisma from '@/lib/prisma';
import logger from '@/lib/logger';

// Submit response to a question
export const POST = asyncHandler(
  requireAuth(async (req: NextRequest, user, { params }: { params: { sessionId: string } }) => {
    const body = await req.json();
    const validatedData = interviewResponseSchema.parse(body);

    // Verify session belongs to user
    const session = await prisma.interviewSession.findUnique({
      where: {
        id: params.sessionId,
        userId: user.userId,
      },
    });

    if (!session) {
      throw new NotFoundError('Session not found');
    }

    // Create response
    const response = await prisma.response.create({
      data: {
        interviewSessionId: params.sessionId,
        questionId: validatedData.questionId,
        answer: validatedData.answer,
        timeSpent: validatedData.timeSpent,
      },
    });

    logger.info(`Response submitted for session ${params.sessionId}`);

    return NextResponse.json(
      {
        message: 'Response submitted successfully',
        response,
      },
      { status: 201 }
    );
  })
);
