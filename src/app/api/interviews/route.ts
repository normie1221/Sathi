import { NextRequest, NextResponse } from 'next/server';
import { asyncHandler } from '@/lib/errors';
import { requireAuth } from '@/lib/auth';
import { createInterviewSchema } from '@/lib/validations';
import prisma from '@/lib/prisma';
import logger from '@/lib/logger';

// Get all interviews
export const GET = asyncHandler(
  requireAuth(async (req: NextRequest, user) => {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get('type');
    const difficulty = searchParams.get('difficulty');

    const interviews = await prisma.interview.findMany({
      where: {
        userId: user.userId,
        isActive: true,
        ...(type && { type: type as any }),
        ...(difficulty && { difficulty: difficulty as any }),
      },
      include: {
        _count: {
          select: { questions: true },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json({ interviews });
  })
);

// Create new interview
export const POST = asyncHandler(
  requireAuth(async (req: NextRequest, user) => {
    const body = await req.json();
    const validatedData = createInterviewSchema.parse(body);

    try {
      // Ensure user exists in database before creating interview
      const dbUser = await prisma.user.findUnique({
        where: { id: user.userId },
      });

      if (!dbUser) {
        // Auto-create user if not exists
        await prisma.user.create({
          data: {
            id: user.userId,
            email: user.email,
            name: user.name,
          },
        });
        logger.info(`Auto-created user in database: ${user.userId}`);
      }

      const interview = await prisma.interview.create({
        data: {
          ...validatedData,
          userId: user.userId,
        },
      });

      logger.info(`New interview created: ${interview.id} by user ${user.userId}`);

      return NextResponse.json(
        {
          message: 'Interview created successfully',
          interview,
        },
        { status: 201 }
      );
    } catch (error: any) {
      logger.error('Error creating interview:', error);
      
      if (error.code === 'P2003') {
        return NextResponse.json(
          { error: 'User not found. Please try signing in again.' },
          { status: 400 }
        );
      }
      
      throw error;
    }
  })
);
