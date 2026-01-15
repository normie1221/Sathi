import { auth, currentUser } from '@clerk/nextjs/server';
import { NextRequest, NextResponse } from 'next/server';
import { AuthenticationError } from './errors';
import prisma from './prisma';

export async function getUserFromRequest() {
  const { userId } = await auth();
  
  if (!userId) {
    throw new AuthenticationError('Authentication required');
  }

  const user = await currentUser();
  
  if (!user) {
    throw new AuthenticationError('User not found');
  }

  const userData = {
    userId: user.id,
    email: user.emailAddresses[0]?.emailAddress || '',
    name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username || 'User',
  };

  // Auto-sync user to database if not exists (fixes foreign key constraint)
  try {
    await prisma.user.upsert({
      where: { id: userId },
      update: {
        email: userData.email,
        name: userData.name,
      },
      create: {
        id: userId,
        email: userData.email,
        name: userData.name,
      },
    });
  } catch (error) {
    console.error('Error syncing user to database:', error);
    // Continue even if sync fails to allow app to function
  }

  return userData;
}

export function requireAuth(
  handler: (req: NextRequest, user: { userId: string; email: string; name: string }, context?: any) => Promise<NextResponse>
) {
  return async (req: NextRequest, context?: any) => {
    const user = await getUserFromRequest();
    return handler(req, user, context);
  };
}
