import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Class from '@/models/class.model';
import { VerifyUser } from '@/middleware/VerifyUser';
import mongoose from 'mongoose';

interface Params {
  params: { id: string };
}

export async function PATCH(req: NextRequest, { params }: Params) {
  await connectDB();

  const auth = VerifyUser(req);
  if ('error' in auth) return auth.error;

  const { userId, role } = auth;

  if (role !== 'teacher') {
    return NextResponse.json({ error: 'Only teachers can update classes' }, { status: 403 });
  }

  const classId = params.id;

  if (!mongoose.Types.ObjectId.isValid(classId)) {
    return NextResponse.json({ error: 'Invalid class ID' }, { status: 400 });
  }

  const body = await req.json();
  const { name, subject, description } = body;

  // Only allow updates if at least one valid field is provided
  if (!name && !subject && !description) {
    return NextResponse.json({ error: 'No valid fields to update' }, { status: 400 });
  }

  try {
    const existingClass = await Class.findById(classId);

    if (!existingClass) {
      return NextResponse.json({ error: 'Class not found' }, { status: 404 });
    }

    if (existingClass.teacher.toString() !== userId) {
      return NextResponse.json({ error: 'Unauthorized: Not your class' }, { status: 401 });
    }

    // Apply updates only if provided
    if (name) existingClass.name = name;
    if (subject) existingClass.subject = subject;
    if (description) existingClass.description = description;

    await existingClass.save();

    return NextResponse.json({ message: 'Class updated successfully', class: existingClass }, { status: 200 });
  } catch (err) {
    console.error('Update error:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
