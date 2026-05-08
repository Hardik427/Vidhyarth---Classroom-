import { NextResponse } from 'next/server';
import bcrypt from 'bcrypt';
import { connectDB } from '@/lib/db';
import User from '@/models/user.model';

export async function POST(req: Request) {
  await connectDB();
  const { name, email, password, role } = await req.json();

  if (!name || !email || !password) {
    return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return NextResponse.json({ error: 'User already exists' }, { status: 409 });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await User.create({
    name,
    email,
    password: hashedPassword,
    role: role || 'student',
  });

  return NextResponse.json({
    message: 'User registered successfully',
    user: { _id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role },
  }, { status: 201 });
}
