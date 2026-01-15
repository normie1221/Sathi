import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';

// Manual user sync endpoint for troubleshooting
export async function POST() {
  try {
    const user = await currentUser();

    if (!user) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const userData = {
      id: user.id,
      email: user.emailAddresses[0]?.emailAddress || '',
      name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username || 'User',
    };

    // Upsert user to database
    const dbUser = await prisma.user.upsert({
      where: { id: user.id },
      update: {
        email: userData.email,
        name: userData.name,
      },
      create: userData,
    });

    return NextResponse.json({
      message: 'User synced successfully',
      user: dbUser,
    });
  } catch (error: any) {
    console.error('Error syncing user:', error);
    return NextResponse.json(
      { error: 'Failed to sync user', details: error.message },
      { status: 500 }
    );
  }
}
