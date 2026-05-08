import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Class from '@/models/class.model';
import { VerifyUser } from '@/middleware/VerifyUser';

export async function GET(req: NextRequest) {
  await connectDB();

  const auth = VerifyUser(req);
  if ('error' in auth) return auth.error;

  const { userId, role } = auth;

  try {
    let classes;

    if (role === 'teacher') {
      // Show only their own classes
      classes = await Class.find({ teacher: userId })
        .select('_id name subject description createdAt students')
        .sort({ createdAt: -1 });
    } else if (role === 'student') {
      // Show classes the student is not already enrolled in
      classes = await Class.find({ students: { $ne: userId } })
        .select('_id name subject description createdAt')
        .sort({ createdAt: -1 });
    } else {
      return NextResponse.json({ error: 'Unauthorized role' }, { status: 403 });
    }

    if (!classes.length) {
      return NextResponse.json([], { status: 200 }); 
    }


    return NextResponse.json(classes, { status: 200 });
  } catch (error) {
    console.error('Error fetching classes:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}