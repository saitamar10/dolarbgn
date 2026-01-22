import { NextResponse } from 'next/server';
import { createLogoutResponse } from '@/lib/middleware/auth';

export async function POST() {
  const { headers } = createLogoutResponse();

  return NextResponse.json(
    { success: true, message: 'Çıkış yapıldı' },
    { headers }
  );
}

export async function GET() {
  const { headers } = createLogoutResponse();

  return NextResponse.json(
    { success: true, message: 'Çıkış yapıldı' },
    { headers }
  );
}
