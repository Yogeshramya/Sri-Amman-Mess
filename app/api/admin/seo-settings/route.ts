import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongodb';
import { revalidatePublicPages } from '@/lib/revalidate';
import { validateSeoPayload } from '@/lib/validation';
import { SeoSettingsModel } from '@/models/SeoSettings';

export async function GET() {
  try {
    await requireAdminSession();
    await connectToDatabase();
    const settings = await SeoSettingsModel.find().sort({ route: 1 }).lean();
    return NextResponse.json({ settings });
  } catch (error) {
    if (error instanceof Error && error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json(
      { error: 'Failed to load SEO settings.' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    await requireAdminSession();
    const body = await request.json();
    const data = validateSeoPayload(body);

    await connectToDatabase();
    const updated = await SeoSettingsModel.findOneAndUpdate(
      { route: data.route },
      { $set: data },
      { new: true, upsert: true, runValidators: true }
    ).lean();

    revalidatePublicPages();
    return NextResponse.json({ setting: updated });
  } catch (error) {
    if (error instanceof Error && error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const message =
      error instanceof Error ? error.message : 'Failed to update SEO settings.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
