import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Class from '@/models/class.model';
import User from '@/models/user.model';
import { VerifyUser } from '@/middleware/VerifyUser';

export async function POST(req: NextRequest) {
  await connectDB();

  const auth = VerifyUser(req);
  if ('error' in auth) return auth.error;

  const { userId, role } = auth;

  // Allow only teachers to create classes
  if (role !== 'teacher') {
    return NextResponse.json({ error: 'Only teachers can create classes' }, { status: 403 });
  }

  try {
    const { name, subject, description } = await req.json();

    if (!name || !subject) {
      return NextResponse.json({ error: 'Name and subject are required' }, { status: 400 });
    }

    const newClass = await Class.create({
      name,
      subject,
      description,
      teacher: userId,
      students: [],
    });

    // Optional: also update teacher's createdClasses
    await User.findByIdAndUpdate(userId, {
      $push: { createdClasses: newClass._id },
    });

    return NextResponse.json({ message: 'Class created successfully', class: newClass }, { status: 201 });
  } catch (error) {
    console.error('Error creating class:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
