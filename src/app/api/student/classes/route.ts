import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import User from '@/models/user.model';
import Class from '@/models/class.model';
import { VerifyUser } from '@/middleware/VerifyUser';

export async function GET(req: NextRequest) {
  await connectDB();

  const authResult = VerifyUser(req);

  // If VerifyUser returns an error response
  if ('error' in authResult) {
    return authResult.error;
  }

  const { userId } = authResult;

  try {
    const user = await User.findById(userId).populate({
      path: 'enrolledClasses',
      model: Class,
      select: '_id name subject',
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json(user.enrolledClasses);
  } catch (error) {
    console.error('Error fetching classes:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
