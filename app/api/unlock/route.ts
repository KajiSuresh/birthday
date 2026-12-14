import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const password = typeof body?.password === 'string' ? body.password : '';

    if (!password) {
      return NextResponse.json(
        { success: false, message: 'Please enter the secret password.' },
        { status: 400 }
      );
    }

    const secret = process.env.LOVE_PASSWORD;

    if (!secret) {
      // Fail closed, never open the experience without a configured secret.
      return NextResponse.json(
        { success: false, message: 'The lock is not configured yet. Try again later.' },
        { status: 500 }
      );
    }

    // Constant-time-ish comparison to avoid trivial timing differences.
    const a = Buffer.from(password);
    const b = Buffer.from(secret);
    const matches = a.length === b.length && timingSafeEqual(a, b);

    if (!matches) {
      return NextResponse.json(
        { success: false, message: 'incorrect' },
        { status: 401 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { success: false, message: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}

function timingSafeEqual(a: Buffer, b: Buffer) {
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}
