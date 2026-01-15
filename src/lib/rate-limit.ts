import { RateLimiterMemory } from 'rate-limiter-flexible';
import { NextRequest, NextResponse } from 'next/server';
import { RateLimitError } from './errors';

// Create a rate limiter: 100 requests per 15 minutes per IP
const rateLimiter = new RateLimiterMemory({
  points: parseInt(process.env.API_RATE_LIMIT || '100'),
  duration: parseInt(process.env.API_RATE_LIMIT_WINDOW || '900'), // 15 minutes
});

export async function checkRateLimit(req: NextRequest): Promise<void> {
  const ip = req.headers.get('x-forwarded-for') || 
             req.headers.get('x-real-ip') || 
             'unknown';

  try {
    await rateLimiter.consume(ip);
  } catch {
    throw new RateLimitError('Too many requests. Please try again later.');
  }
}

export function withRateLimit(
  handler: (req: NextRequest, context?: any) => Promise<NextResponse>
) {
  return async (req: NextRequest, context?: any) => {
    await checkRateLimit(req);
    return handler(req, context);
  };
}
