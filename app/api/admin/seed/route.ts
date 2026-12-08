import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth';
import { seedDatabaseIfEmpty } from '@/lib/data-service';
import { revalidatePublicPages } from '@/lib/revalidate';

export async function POST() {
  try {
    await requireAdminSession();
    const result = await seedDatabaseIfEmpty();
    revalidatePublicPages();
    return NextResponse.json({ ok: true, result });
  } catch (error) {
    if (error instanceof Error && error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const message = error instanceof Error ? error.message : 'Seed failed.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
