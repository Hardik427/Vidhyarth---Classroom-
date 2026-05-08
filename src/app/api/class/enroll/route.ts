import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import User from '@/models/user.model';
import Class from '@/models/class.model';
import { VerifyUser } from '@/middleware/VerifyUser';
import mongoose from 'mongoose';

export async function POST(req: NextRequest) {
  await connectDB();

  const auth = VerifyUser(req);
  if ('error' in auth) return auth.error;

  const { userId, role } = auth;

  if (role !== 'student') {
    return NextResponse.json({ error: 'Only students can enroll in classes' }, { status: 403 });
  }

  const { classId } = await req.json();

  if (!classId || !mongoose.Types.ObjectId.isValid(classId)) {
    return NextResponse.json({ error: 'Invalid class ID' }, { status: 400 });
  }

  try {
    const targetClass = await Class.findById(classId);

    if (!targetClass) {
      return NextResponse.json({ error: 'Class not found' }, { status: 404 });
    }

    // Prevent duplicate enrollment
    const isAlreadyEnrolled = targetClass.students.includes(userId);
    if (isAlreadyEnrolled) {
      return NextResponse.json({ message: 'Already enrolled in this class' }, { status: 200 });
    }

    // Add student to class
    targetClass.students.push(userId);
    await targetClass.save();

    // Add class to user's enrolledClasses
    await User.findByIdAndUpdate(userId, {
      $addToSet: { enrolledClasses: classId },
    });

    return NextResponse.json({ message: 'Enrolled successfully' }, { status: 200 });
  } catch (err) {
    console.error('Enroll error:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
