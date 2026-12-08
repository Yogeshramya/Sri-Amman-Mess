import { NextResponse } from 'next/server';
import { businessConfig } from '@/config/business';
import { requireAdminSession } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongodb';
import { revalidatePublicPages } from '@/lib/revalidate';
import { validateBusinessSettingsPayload } from '@/lib/validation';
import { BusinessSettingsModel } from '@/models/BusinessSettings';

export async function GET() {
  try {
    await requireAdminSession();
    await connectToDatabase();
    const doc = await BusinessSettingsModel.findOne({ key: 'primary' }).lean();
    return NextResponse.json({
      settings: doc ?? {
        ...businessConfig,
        isPublished: true,
      },
    });
  } catch (error) {
    if (error instanceof Error && error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json(
      { error: 'Failed to load business settings.' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    await requireAdminSession();
    const body = await request.json();
    const data = validateBusinessSettingsPayload(body);

    await connectToDatabase();
    const updated = await BusinessSettingsModel.findOneAndUpdate(
      { key: 'primary' },
      { $set: data },
      { new: true, upsert: true, runValidators: true }
    ).lean();

    revalidatePublicPages();
    return NextResponse.json({ settings: updated });
  } catch (error) {
    if (error instanceof Error && error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const message =
      error instanceof Error
        ? error.message
        : 'Failed to update business settings.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
