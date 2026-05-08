import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Assignment from '@/models/assignment.model';
import Class from '@/models/class.model';
import { VerifyUser } from '@/middleware/VerifyUser';

export async function GET(req: NextRequest, ctx: { params: { id: string } }) {
  // 🟡 Delay accessing params.id until inside an async block
  const assignmentId = (await Promise.resolve(ctx.params)).id;

  await connectDB();

  const auth = await VerifyUser(req);
  if ('error' in auth) return auth.error;

  const { userId } = auth;

  const assignment = await Assignment.findById(assignmentId).lean() as {
    _id: string;
    classId: string;
    [key: string]: any;
  } | null;

  if (!assignment) {
    return NextResponse.json({ error: 'Assignment not found' }, { status: 404 });
  }

  const cls = await Class.findById(assignment.classId)
    .select('teacher students')
    .lean() as {
      teacher: any;
      students: any[];
    } | null;

  if (!cls) {
    return NextResponse.json({ error: 'Class not found' }, { status: 404 });
  }

  const isTeacher = String(cls.teacher) === userId;
  const isStudent = cls.students.some((s) => String(s) === userId);

  if (!isTeacher && !isStudent) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  return NextResponse.json(assignment, { status: 200 });
}
