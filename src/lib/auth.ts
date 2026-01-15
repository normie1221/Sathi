import { auth, currentUser } from '@clerk/nextjs/server';
import { NextRequest, NextResponse } from 'next/server';
import { AuthenticationError } from './errors';

export async function getUserFromRequest() {
  const { userId } = await auth();
  
  if (!userId) {
    throw new AuthenticationError('Authentication required');
  }

  const user = await currentUser();
  
  if (!user) {
    throw new AuthenticationError('User not found');
  }

  return {
    userId: user.id,
    email: user.emailAddresses[0]?.emailAddress || '',
    name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username || 'User',
  };
}

export function requireAuth(
  handler: (req: NextRequest, user: { userId: string; email: string; name: string }, context?: any) => Promise<NextResponse>
) {
  return async (req: NextRequest, context?: any) => {
    const user = await getUserFromRequest();
    return handler(req, user, context);
  };
}
