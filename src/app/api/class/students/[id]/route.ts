import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Class from '@/models/class.model';
import { VerifyUser } from '@/middleware/VerifyUser';
import mongoose from 'mongoose';

interface Params{
    params: {id : string};
}

export async function GET(req:NextRequest,{params}: Params){
    await connectDB();

    const auth = VerifyUser(req);
    if ('error' in auth) return auth.error;

    const {userId,role} = auth;
    const classId = params.id;

    if (!mongoose.Types.ObjectId.isValid(classId)) {
    return NextResponse.json({ error: 'Invalid class ID' }, { status: 400 });
  }
    try {
    const existingClass = await Class.findById(classId)
      .populate({
        path: 'students',
        select: '_id name email profilePic',
      })
      .populate('teacher', '_id name');
    if (!existingClass) {
      return NextResponse.json({ error: 'Class not found' }, { status: 404 });
    }

    // Only the teacher of the class can view enrolled students
    if (existingClass.teacher._id.toString() !== userId) {
      return NextResponse.json({ error: 'Unauthorized: Not your class' }, { status: 403 });
    }

    return NextResponse.json({
      classId: existingClass._id,
      className: existingClass.name,
      subject: existingClass.subject,
      students: existingClass.students,
    }, { status: 200 });

  } catch (err) {
    console.error('Error fetching students:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}