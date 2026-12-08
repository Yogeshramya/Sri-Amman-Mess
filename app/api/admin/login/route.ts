import { NextResponse } from 'next/server';
import { verifyPassword } from '@/lib/auth';
import { connectToDatabase, isMongoConfigured } from '@/lib/mongodb';
import {
  ADMIN_SESSION_COOKIE,
  SESSION_DURATION_SECONDS,
  isAuthSecretConfigured,
  signAdminToken,
} from '@/lib/session';
import { asTrimmedString } from '@/lib/validation';
import { UserModel } from '@/models/User';

export async function POST(request: Request) {
  if (!isMongoConfigured()) {
    return NextResponse.json(
      { error: 'MONGODB_URI is not configured.' },
      { status: 503 }
    );
  }
  if (!isAuthSecretConfigured()) {
    return NextResponse.json(
      { error: 'AUTH_SECRET (minimum 16 characters) is not configured.' },
      { status: 503 }
    );
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const email = asTrimmedString(body.email, 160).toLowerCase();
    const password = typeof body.password === 'string' ? body.password : '';

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required.' },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const user = await UserModel.findOne({ email, role: 'admin' });

    if (!user || !verifyPassword(password, user.passwordHash)) {
      return NextResponse.json(
        { error: 'Invalid email or password.' },
        { status: 401 }
      );
    }

    const token = await signAdminToken({
      userId: String(user._id),
      email: user.email,
      name: user.name,
      role: 'admin',
    });

    const response = NextResponse.json({
      ok: true,
      user: { email: user.email, name: user.name },
    });

    const isHttps =
      request.headers.get('x-forwarded-proto') === 'https' ||
      request.url.startsWith('https://');

    response.cookies.set(ADMIN_SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: isHttps,
      path: '/',
      maxAge: SESSION_DURATION_SECONDS,
    });

    return response;
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Login failed.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
