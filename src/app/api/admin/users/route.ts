import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import User from '@/models/user.model';
import { VerifyUser } from '@/middleware/VerifyUser';

export async function GET(req: NextRequest) {
  await connectDB();

  const auth = VerifyUser(req);
  if ('error' in auth || auth.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  const users = await User.find().select('_id name email role');

  const grouped = {
    students: users.filter(u => u.role === 'student'),
    teachers: users.filter(u => u.role === 'teacher'),
    admins: users.filter(u => u.role === 'admin'),
  };

  return NextResponse.json(grouped);
}
