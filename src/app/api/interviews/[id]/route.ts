import { NextRequest, NextResponse } from 'next/server';
import { asyncHandler, NotFoundError } from '@/lib/errors';
import { requireAuth } from '@/lib/auth';
import prisma from '@/lib/prisma';

// Get interview by ID
export const GET = asyncHandler(
  requireAuth(async (req: NextRequest, user, { params }: { params: { id: string } }) => {
    const interview = await prisma.interview.findUnique({
      where: {
        id: params.id,
        userId: user.userId,
      },
      include: {
        questions: {
          include: {
            question: true,
          },
          orderBy: {
            order: 'asc',
          },
        },
      },
    });

    if (!interview) {
      throw new NotFoundError('Interview not found');
    }

    return NextResponse.json({ interview });
  })
);

// Update interview
export const PATCH = asyncHandler(
  requireAuth(async (req: NextRequest, user, { params }: { params: { id: string } }) => {
    const body = await req.json();

    const interview = await prisma.interview.update({
      where: {
        id: params.id,
        userId: user.userId,
      },
      data: body,
    });

    return NextResponse.json({
      message: 'Interview updated successfully',
      interview,
    });
  })
);

// Delete interview
export const DELETE = asyncHandler(
  requireAuth(async (req: NextRequest, user, { params }: { params: { id: string } }) => {
    await prisma.interview.delete({
      where: {
        id: params.id,
        userId: user.userId,
      },
    });

    return NextResponse.json({
      message: 'Interview deleted successfully',
    });
  })
);
