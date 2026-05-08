import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Class from '@/models/class.model';
import User from '@/models/user.model';
import { VerifyUser } from '@/middleware/VerifyUser';
import mongoose from 'mongoose';

// Change function signature to use context for params
export async function DELETE(req: NextRequest, context: { params: { id: string } }) {
  await connectDB();
  const auth = VerifyUser(req);
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: 401 });
  }

  const { role } = auth;

  if (role !== 'admin') {
    return NextResponse.json({ error: 'Only admins can delete classes' }, { status: 403 });
  }

  const classId = context.params.id;

  if (!mongoose.Types.ObjectId.isValid(classId)) {
    return NextResponse.json({ error: 'Invalid class ID' }, { status: 400 });
  }

  try {
    const existingClass = await Class.findById(classId);
    if (!existingClass) {
      return NextResponse.json({ error: 'Class not found' }, { status: 404 });
    }

    await Class.findByIdAndDelete(classId);

    // Also remove this class from the teacher's createdClasses array if needed
    await User.findByIdAndUpdate(existingClass.teacher, {
      $pull: { createdClasses: classId },
    });

    return NextResponse.json({ message: 'Class deleted successfully' }, { status: 200 });
  } catch (err) {
    console.error('Error deleting class:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
