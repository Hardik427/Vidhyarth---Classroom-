import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { VerifyUser } from '@/middleware/VerifyUser';
import Class from '@/models/class.model';
import Assignment from '@/models/assignment.model';

export async function GET(req: NextRequest) {
  await connectDB();

  const auth = VerifyUser(req);
  if ('error' in auth) return auth.error;

  const { userId, role } = auth;

  if (role !== 'teacher') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  try {
    const classes = await Class.find({ teacher: userId }).select('_id name subject');

    const data = await Promise.all(
      classes.map(async (cls) => {
        const assignments = await Assignment.find({ classId: cls._id })
          .select('_id title description dueDate createdAt')
          .sort({ createdAt: -1 });

        return {
          classId: cls._id,
          className: cls.name,
          subject: cls.subject,
          assignments,
        };
      })
    );

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error('Error fetching teacher assignments:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
