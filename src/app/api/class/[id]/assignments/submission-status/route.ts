import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Assignment from '@/models/assignment.model';
import Submission from '@/models/submission.model';
import { VerifyUser } from '@/middleware/VerifyUser';

interface Params {
  params: { id: string }; // classId
}


export async function GET(req: NextRequest, ctx: { params: { id: string } }) {
  try {
    await connectDB();

    const user = await VerifyUser(req);
    // Check if user is an error or missing required properties
    if (!user || 'error' in user || user.role !== 'student' || !user.userId) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }
  const classId = (await Promise.resolve(ctx.params)).id;

    // Get all assignments for the class
    const assignments = await Assignment.find({ classId });

    // Get all submissions by this student for these assignments
    const submissions = await Submission.find({
      studentId: user.userId,
      assignmentId: { $in: assignments.map(a => a._id) },
    });

    const submittedAssignmentIds = new Set(submissions.map(sub => sub.assignmentId.toString()));

    const submitted = assignments.filter(a => submittedAssignmentIds.has(a._id.toString()));
    const notSubmitted = assignments.filter(a => !submittedAssignmentIds.has(a._id.toString()));

    return NextResponse.json({ submitted, notSubmitted }, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: 'Server error' }, { status: 500 });
  }
}
