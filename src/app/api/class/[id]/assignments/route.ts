// src/app/api/class/[id]/assignments/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Assignment from '@/models/assignment.model';
import Class from '@/models/class.model';
import { VerifyUser } from '@/middleware/VerifyUser';

export async function GET(
  req: NextRequest,
  ctx: { params: Promise<{ id: string }> }
) {
  await connectDB();
  const { id: classId } = await ctx.params;

  // auth
  const auth = VerifyUser(req);
  if ('error' in auth) return auth.error;
  const { userId } = auth;

  // ensure user belongs to class
  const cls = await Class.findById(classId).select('teacher students').lean();
  if (!cls)
    return NextResponse.json({ error: 'Class not found' }, { status: 404 });
  // Ensure cls is not an array
  if (Array.isArray(cls)) {
    return NextResponse.json({ error: 'Class not found' }, { status: 404 });
  }
  const allowed =
    String(cls.teacher) === userId ||
    (Array.isArray(cls.students) && cls.students.some((s: any) => String(s) === userId));
  if (!allowed)
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  // fetch assignments
  const list = await Assignment.find({ classId })
    .select('_id title description dueDate createdAt')
    .sort({ dueDate: 1 })
    .lean();

  return NextResponse.json(list, { status: 200 });
}
