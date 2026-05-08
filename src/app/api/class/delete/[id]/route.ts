import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Class from '@/models/class.model';
import User from '@/models/user.model';
import { VerifyUser } from '@/middleware/VerifyUser';
import mongoose from 'mongoose';

interface Params {
  params: { id: string };
}

export async function DELETE(req: NextRequest, { params }: Params) {
  await connectDB();
  const auth = VerifyUser(req);
  if ('error' in auth) return auth.error;

  const { userId, role } = auth;

  if (role !== 'teacher' ) {
    return NextResponse.json({ error: 'Only teachers can delete classes' }, { status: 403 });
  }

  const classId = params.id;

  if (!mongoose.Types.ObjectId.isValid(classId)) {
    return NextResponse.json({ error: 'Invalid class ID' }, { status: 400 });
  }

  try {
    const existingClass = await Class.findById(classId);
    if (!existingClass) {
      return NextResponse.json({ error: 'Class not found' }, { status: 404 });
    }

    // Ensure the teacher owns the class
    if (existingClass.teacher.toString() !== userId) {
  const auth = VerifyUser(req);
        console.log("not your class")

      return NextResponse.json({ error: 'Unauthorized: Not your class' }, { status: 401 });
    }

    await Class.findByIdAndDelete(classId);

    // Remove the class reference from teacher's createdClasses
    await User.findByIdAndUpdate(userId, {
      $pull: { createdClasses: classId },
    });

    return NextResponse.json({ message: 'Class deleted successfully' }, { status: 200 });
  } catch (err) {
    console.error('Error deleting class:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
