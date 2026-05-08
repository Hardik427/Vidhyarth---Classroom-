import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Class from '@/models/class.model';
import { VerifyUser } from '@/middleware/VerifyUser';

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  await connectDB();

  const auth = VerifyUser(req);
  if ('error' in auth) return auth.error;

  const { userId } = auth;
  const { id: classId } = await context.params;

  try {
    const cls = await Class.findById(classId)
      .populate('teacher', 'name email')
      .populate('students', 'name email profilePic')
      .lean();

    if (!cls) {
      return NextResponse.json({ error: 'Class not found' }, { status: 404 });
    }

    return NextResponse.json(cls, { status: 200 });
  } catch (error) {
    console.error('Error fetching class:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
