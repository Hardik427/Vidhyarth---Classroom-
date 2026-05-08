import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { VerifyUser } from '@/middleware/VerifyUser';
import Class from '@/models/class.model';

export async function GET(req: NextRequest) {
  await connectDB();

  const auth = VerifyUser(req);
  if ('error' in auth) return auth.error;

  const { userId, role } = auth;

  if (role !== 'teacher') {
    return NextResponse.json(
      { error: 'Only teachers can access their student list' },
      { status: 403 },
    );
  }

  try {
    // Fetch teacher's classes and populate students
    const classes = await Class.find({ teacher: userId })
      .populate({
        path: 'students',
        select: '_id name email profilePic createdAt',
      })
      .select('name subject students')
      .lean();

    // Format response to include class details + enrolled students
    const result = classes.map((cls) => ({
      _id: cls._id,
      name: cls.name,
      subject: cls.subject,
      students: cls.students || [],
    }));

    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    console.error('Error fetching students:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
    