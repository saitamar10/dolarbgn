import { NextRequest, NextResponse } from 'next/server';
import { authenticateUser } from '@/lib/services/admin-auth-service';
import { createAuthResponse } from '@/lib/middleware/auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, rememberMe } = body;

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        { error: 'E-posta ve şifre gerekli' },
        { status: 400 }
      );
    }

    // Authenticate
    const result = await authenticateUser(email, password);

    if (!result.success) {
      return NextResponse.json(
        {
          error: result.error,
          lockoutSeconds: result.lockoutSeconds
        },
        { status: 401 }
      );
    }

    // Create response with auth cookie
    const { headers } = createAuthResponse(result.token!, rememberMe);

    return NextResponse.json(
      {
        success: true,
        user: result.user,
        mustChangePassword: result.user?.mustChangePassword
      },
      { headers }
    );
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Giriş işlemi başarısız' },
      { status: 500 }
    );
  }
}
