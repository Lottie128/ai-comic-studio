import { NextResponse } from 'next/server';
import { signToken } from '@/lib/auth';
import { cookies } from 'next/headers';

export async function POST(request: Request) {
  const { token, email } = await request.json();

  // In a real app, verify the magic token against DB.
  // For now, we stub verification and issue a JWT.

  if (!email) {
    return NextResponse.json({ error: 'Invalid token' }, { status: 400 });
  }

  const jwt = await signToken({ userId: 'user_123', email });
  
  const cookieStore = await cookies();
  cookieStore.set('token', jwt, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24, // 24 hours
    path: '/',
  });

  return NextResponse.json({ success: true });
}
