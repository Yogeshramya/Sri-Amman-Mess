import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongodb';
import { revalidatePublicPages } from '@/lib/revalidate';
import { validateGalleryPayload } from '@/lib/validation';
import { GalleryItemModel } from '@/models/GalleryItem';

export async function GET() {
  try {
    await requireAdminSession();
    await connectToDatabase();
    const items = await GalleryItemModel.find()
      .sort({ sortOrder: 1, createdAt: -1 })
      .lean();
    return NextResponse.json({ items });
  } catch (error) {
    if (error instanceof Error && error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json(
      { error: 'Failed to load gallery items.' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    await requireAdminSession();
    const body = await request.json();
    const data = validateGalleryPayload(body);

    await connectToDatabase();
    const created = await GalleryItemModel.create(data);
    revalidatePublicPages();

    return NextResponse.json({ item: created }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const message =
      error instanceof Error ? error.message : 'Failed to create gallery item.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
