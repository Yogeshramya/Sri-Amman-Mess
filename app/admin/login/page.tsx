import { redirect } from 'next/navigation';
import { LoginClient } from '@/components/admin/LoginClient';
import { getAdminSession } from '@/lib/auth';
import { connectToDatabase, isMongoConfigured } from '@/lib/mongodb';
import { isAuthSecretConfigured } from '@/lib/session';
import { UserModel } from '@/models/User';

export const dynamic = 'force-dynamic';

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) {
    redirect('/admin/dashboard');
  }

  const mongoConfigured = isMongoConfigured();
  const authSecretConfigured = isAuthSecretConfigured();
  let dbConnected = false;
  let hasAdminUser = false;

  if (mongoConfigured) {
    try {
      await connectToDatabase();
      dbConnected = true;
      hasAdminUser = (await UserModel.countDocuments({ role: 'admin' })) > 0;
    } catch {
      dbConnected = false;
    }
  }

  return (
    <LoginClient
      mongoConfigured={mongoConfigured}
      dbConnected={dbConnected}
      authSecretConfigured={authSecretConfigured}
      hasAdminUser={hasAdminUser}
      defaultEmailHint={process.env.ADMIN_EMAIL?.trim() || ''}
    />
  );
}
