import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import { verifyToken, getUserById, JWTPayload } from '@/lib/services/admin-auth-service';

export const AUTH_COOKIE_NAME = 'admin_token';

// Verify auth from request (for API routes)
export async function verifyAuth(request: NextRequest): Promise<{
  isAuthenticated: boolean;
  user?: Awaited<ReturnType<typeof getUserById>>;
  payload?: JWTPayload;
}> {
  const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return { isAuthenticated: false };
  }

  const payload = await verifyToken(token);
  if (!payload) {
    return { isAuthenticated: false };
  }

  const user = await getUserById(payload.userId);
  if (!user) {
    return { isAuthenticated: false };
  }

  return { isAuthenticated: true, user, payload };
}

// Get auth from cookies (for server components)
export async function getAuthFromCookies(): Promise<{
  isAuthenticated: boolean;
  user?: Awaited<ReturnType<typeof getUserById>>;
  payload?: JWTPayload;
}> {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return { isAuthenticated: false };
  }

  const payload = await verifyToken(token);
  if (!payload) {
    return { isAuthenticated: false };
  }

  const user = await getUserById(payload.userId);
  if (!user) {
    return { isAuthenticated: false };
  }

  return { isAuthenticated: true, user, payload };
}

// Create auth response with cookie
export function createAuthResponse(
  token: string,
  rememberMe: boolean = false
): { headers: Headers } {
  const headers = new Headers();
  const maxAge = rememberMe ? 7 * 24 * 60 * 60 : 24 * 60 * 60; // 7 days or 1 day

  headers.set(
    'Set-Cookie',
    `${AUTH_COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`
  );

  return { headers };
}

// Clear auth cookie
export function createLogoutResponse(): { headers: Headers } {
  const headers = new Headers();
  headers.set(
    'Set-Cookie',
    `${AUTH_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0`
  );
  return { headers };
}

// Unauthorized response
export function unauthorizedResponse(message: string = 'Yetkisiz erişim'): NextResponse {
  return NextResponse.json(
    { error: message },
    { status: 401 }
  );
}

// Require auth middleware for API routes
export async function requireAuth(
  request: NextRequest,
  handler: (request: NextRequest, auth: { user: NonNullable<Awaited<ReturnType<typeof getUserById>>>; payload: JWTPayload }) => Promise<NextResponse>
): Promise<NextResponse> {
  const auth = await verifyAuth(request);

  if (!auth.isAuthenticated || !auth.user || !auth.payload) {
    return unauthorizedResponse();
  }

  return handler(request, { user: auth.user, payload: auth.payload });
}

// Verify cron secret
export function verifyCronSecret(request: NextRequest): boolean {
  const cronSecret = process.env.CRON_SECRET;

  if (!cronSecret) {
    // In development, allow without secret
    return process.env.NODE_ENV !== 'production';
  }

  // Check authorization header
  const authHeader = request.headers.get('authorization');
  if (authHeader === `Bearer ${cronSecret}`) {
    return true;
  }

  // Check query parameter (for manual testing)
  const url = new URL(request.url);
  const secretParam = url.searchParams.get('secret');
  if (secretParam === cronSecret) {
    return true;
  }

  return false;
}

// Cron unauthorized response
export function cronUnauthorizedResponse(): NextResponse {
  return NextResponse.json(
    { error: 'Unauthorized - Invalid cron secret' },
    { status: 401 }
  );
}
