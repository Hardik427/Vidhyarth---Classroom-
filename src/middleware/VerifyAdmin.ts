import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/jwt';
import { JwtPayload } from 'jsonwebtoken';

interface VerifyUserResult {
  userId?: string;
  role?: 'student' | 'teacher' | 'admin';
  error?: NextResponse;
}

export function VerifyAdmin(request: NextRequest, requireAdmin = false): VerifyUserResult {
  const token = request.cookies.get('token')?.value;

  if (!token) {
    return {
      error: NextResponse.json({ message: 'Unauthorized: No token' }, { status: 401 }),
    };
  }

  try {
    const decoded = verifyToken(token);

    if (
      !decoded ||
      typeof decoded === 'string' ||
      !('userId' in decoded) ||
      !('role' in decoded)
    ) {
      return {
        error: NextResponse.json({ message: 'Invalid token structure' }, { status: 401 }),
      };
    }

    const { userId, role } = decoded as JwtPayload;

    if (requireAdmin && role !== 'admin') {
      return {
        error: NextResponse.json({ message: 'Access denied: Admins only' }, { status: 403 }),
      };
    }

    return {
      userId,
      role,
    };
  } catch (err) {
    console.error('JWT verification failed:', err);
    return {
      error: NextResponse.json({ message: 'Token expired or invalid' }, { status: 401 }),
    };
  }
}
