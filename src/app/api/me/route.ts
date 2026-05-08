// File: app/api/me/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { VerifyUser } from '@/middleware/VerifyUser';
import User from '@/models/user.model';
import { connectDB } from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const { error, userId } = VerifyUser(req);

    if (error) return error; // returns a NextResponse

    const user = await User.findById(userId).select('-password');
    if (!user) {
      return NextResponse.json({ authenticated: false }, { status: 404 });
    }

    return NextResponse.json({ authenticated: true, user }, { status: 200 });
  } catch (err) {
    console.error('Error in /api/me:', err);
    return NextResponse.json({ authenticated: false, error: 'Server error' }, { status: 500 });
  }
}
