import { NextResponse } from 'next/server';
import { hashPassword } from '@/lib/auth';
import { seedDatabaseIfEmpty } from '@/lib/data-service';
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
    await connectToDatabase();
    const existingCount = await UserModel.countDocuments({ role: 'admin' });
    if (existingCount > 0) {
      return NextResponse.json(
        { error: 'An administrator account already exists. Please sign in.' },
        { status: 403 }
      );
    }

    const body = (await request.json()) as Record<string, unknown>;
    const email = asTrimmedString(body.email, 160).toLowerCase();
    const name = asTrimmedString(body.name, 120) || 'Restaurant Administrator';
    const password = typeof body.password === 'string' ? body.password : '';

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Please provide a valid administrator email address.' },
        { status: 400 }
      );
    }

    const configuredAdminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    if (configuredAdminEmail && email !== configuredAdminEmail) {
      return NextResponse.json(
        { error: 'Email does not match the configured ADMIN_EMAIL.' },
        { status: 403 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: 'Password must be at least 8 characters long.' },
        { status: 400 }
      );
    }

    const user = await UserModel.create({
      email,
      name,
      passwordHash: hashPassword(password),
      role: 'admin',
    });

    await seedDatabaseIfEmpty();

    const token = await signAdminToken({
      userId: String(user._id),
      email: user.email,
      name: user.name,
      role: 'admin',
    });

    const response = NextResponse.json(
      { ok: true, user: { email: user.email, name: user.name } },
      { status: 201 }
    );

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
    const message = error instanceof Error ? error.message : 'Setup failed.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
