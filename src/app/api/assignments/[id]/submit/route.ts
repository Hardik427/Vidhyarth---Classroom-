// src/app/api/assignments/[id]/submit/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { VerifyUser } from '@/middleware/VerifyUser';
import Class from '@/models/class.model';
import Assignment from '@/models/assignment.model';
import Submission from '@/models/submission.model';

import { writeFile } from 'fs/promises';
import path from 'path';
import { randomUUID } from 'crypto';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest, ctx: { params: { id: string } }) {
    await connectDB();
  const assignmentId = (await Promise.resolve(ctx.params)).id;
    const auth = VerifyUser(req);
    if ('error' in auth) return auth.error;
    const { userId, role } = auth;

    if (role !== 'student') {
        return NextResponse.json({ error: 'Only students can submit assignments' }, { status: 403 });
    }

    const formData = await req.formData();
    const file: File | null = formData.get('file') as unknown as File;

    if (!file || !file.name) {
        return NextResponse.json({ error: 'File is required' }, { status: 400 });
    }

    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
        return NextResponse.json({ error: 'Invalid file type' }, { status: 400 });
    }

    const assignment = await Assignment.findById(assignmentId).lean();
    if (!assignment) {
        return NextResponse.json({ error: 'Assignment not found' }, { status: 404 });
    }
    if (Array.isArray(assignment)) {
        return NextResponse.json({ error: 'Assignment not found' }, { status: 404 });
    }
    const cls = await Class.findById(assignment.classId).select('students').lean();
    if (Array.isArray(cls)) {
        return NextResponse.json({ error: 'Class not found' }, { status: 404 });
    }
    if (!cls || !cls.students.some((s: any) => String(s) === userId)) {
        return NextResponse.json({ error: 'You are not enrolled in this class' }, { status: 403 });
    }

    // Save file to local /uploads directory
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const fileExt = path.extname(file.name);
    const fileName = `${randomUUID()}${fileExt}`;
    const uploadPath = path.join(process.cwd(), 'public', 'uploads', fileName);
    await writeFile(uploadPath, buffer);

    const fileUrl = `/uploads/${fileName}`;

    const submission = await Submission.create({
        assignmentId,
        studentId: userId,
        fileUrl,
        submittedAt: new Date(),
    });

    return NextResponse.json({ message: 'Submitted successfully', submission }, { status: 201 });
}
