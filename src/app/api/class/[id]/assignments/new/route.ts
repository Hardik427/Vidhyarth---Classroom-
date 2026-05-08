// src/app/api/class/[id]/assignments/new/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Assignment from '@/models/assignment.model';
import Class from '@/models/class.model';
import { VerifyUser } from '@/middleware/VerifyUser';

export async function POST(
  req: NextRequest,
  ctx: { params: Promise<{ id: string }> }
) {
  await connectDB();
  const { id: classId } = await ctx.params;

  const auth = VerifyUser(req);
  if ('error' in auth) return auth.error;
  const { userId, role } = auth;

  if (role !== 'teacher')
    return NextResponse.json({ error: 'Only teachers can post' }, { status: 403 });


  // verify teacher owns this class
  const cls = await Class.findById(classId).select('teacher').lean();
  if(Array.isArray(cls)){
    return NextResponse.json({ error: 'Class not found' }, { status: 404 });
  }
  if (!cls || String(cls.teacher) !== userId)
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });

  const { title, description, dueDate } = await req.json();
  if (!title || !dueDate)
    return NextResponse.json(
      { error: 'title and dueDate are required' },
      { status: 400 }
    );

  const assignment = await Assignment.create({
    title,
    description,
    dueDate,
    classId,
    createdBy: userId,
  });

  return NextResponse.json(
    { message: 'Assignment created', assignment },
    { status: 201 }
  );
}
