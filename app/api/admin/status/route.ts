import { NextResponse } from 'next/server';
import { connectToDatabase, isMongoConfigured } from '@/lib/mongodb';
import { isR2StorageConfigured } from '@/lib/r2';
import { isAuthSecretConfigured } from '@/lib/session';
import { UserModel } from '@/models/User';

export async function GET() {
  const mongoConfigured = isMongoConfigured();
  const authSecretConfigured = isAuthSecretConfigured();
  const r2Configured = isR2StorageConfigured();
  const adminEmailConfigured = Boolean(process.env.ADMIN_EMAIL?.trim());

  let hasAdminUser = false;
  let dbConnected = false;

  if (mongoConfigured) {
    try {
      await connectToDatabase();
      dbConnected = true;
      hasAdminUser = (await UserModel.countDocuments({ role: 'admin' })) > 0;
    } catch {
      dbConnected = false;
    }
  }

  return NextResponse.json({
    mongoConfigured,
    dbConnected,
    authSecretConfigured,
    r2Configured,
    adminEmailConfigured,
    hasAdminUser,
  });
}
