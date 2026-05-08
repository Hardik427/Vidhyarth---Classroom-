import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/jwt';

interface VerifyUserResult {
  userId: string;
  role: string;
}

interface VerifyUserError {
  error: NextResponse;
}

export function VerifyUser(request: NextRequest): VerifyUserResult | VerifyUserError {
  const token = request.cookies.get('token')?.value; // ⛔️ Disabled for Postman testing
  // let token: string | undefined;

  // // ✅ TEMP: Get token from Authorization header (e.g., Postman)
  // const authHeader = request.headers.get('authorization');
  // if (authHeader && authHeader.startsWith('Bearer ')) {
  //   token = authHeader.split(' ')[1];
  // }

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
      !('id' in decoded) ||
      !('role' in decoded)
    ) {
      return {
        error: NextResponse.json({ message: 'Invalid token structure' }, { status: 401 }),
      };
    }

    return {
      userId: (decoded as { id: string; role: string }).id,
      role: (decoded as { id: string; role: string }).role,
    };
  } catch (err) {
    console.error('JWT verification failed:', err);
    return {
      error: NextResponse.json({ message: 'Token expired or invalid' }, { status: 401 }),
    };
  }
}
