import { NextRequest, NextResponse } from 'next/server';
import { asyncHandler } from '@/lib/errors';
import { requireAuth } from '@/lib/auth';
import { createQuestionSchema } from '@/lib/validations';
import prisma from '@/lib/prisma';

// Get all questions
export const GET = asyncHandler(
  requireAuth(async (req: NextRequest) => {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get('type');
    const difficulty = searchParams.get('difficulty');

    const questions = await prisma.question.findMany({
      where: {
        ...(type && { type: type as any }),
        ...(difficulty && { difficulty: difficulty as any }),
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json({ questions });
  })
);

// Create new question
export const POST = asyncHandler(
  requireAuth(async (req: NextRequest) => {
    const body = await req.json();
    const validatedData = createQuestionSchema.parse(body);

    const question = await prisma.question.create({
      data: validatedData,
    });

    return NextResponse.json(
      {
        message: 'Question created successfully',
        question,
      },
      { status: 201 }
    );
  })
);
