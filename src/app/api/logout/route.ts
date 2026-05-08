// File: app/api/logout/route.ts

import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST() {
  const cookieStore = cookies();

 (await cookies()).set('token', '', {
    httpOnly: true,
    path: '/',
    expires: new Date(0), // expire immediately
  });

  return NextResponse.json({ message: 'Logged out successfully' });
}
