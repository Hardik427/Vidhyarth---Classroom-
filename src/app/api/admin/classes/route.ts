import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Class from '@/models/class.model';
import { VerifyUser } from '@/middleware/VerifyUser';

export async function GET(req: NextRequest) {
  await connectDB();

  const auth = VerifyUser(req);
  if ('error' in auth || auth.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  try {
    const allClasses = await Class.find()
      .populate('teacher', 'name email role')
      .sort({ createdAt: -1 });

    // Flatten and normalize output
    const formatted = allClasses.map((cls) => ({
      _id: cls._id.toString(),
      title: cls.name,
      subject: cls.subject,
      description: cls.description || '',
      createdBy: {
        name: cls.teacher?.name || 'Unknown',
        email: cls.teacher?.email || 'Unknown',
      },
    }));

    return NextResponse.json(formatted);
  } catch (err) {
    console.error('Error fetching classes:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
