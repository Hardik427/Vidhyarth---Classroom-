import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import User from '@/models/user.model';
import { VerifyUser } from '@/middleware/VerifyUser';

export async function GET(req: NextRequest) {
  await connectDB();

  const auth = VerifyUser(req);
  if ('error' in auth) return auth.error;

  const { role } = auth;
    console.log(auth);
  // Only admin should access this route
  if (role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  try {
    const totalUsers = await User.countDocuments();
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalTeachers = await User.countDocuments({ role: 'teacher' });
    const totalAdmins = await User.countDocuments({ role: 'admin' });

    return NextResponse.json(
      {
        totalUsers,
        totalStudents,
        totalTeachers,
        totalAdmins,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error fetching user stats:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
