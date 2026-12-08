import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongodb';
import { revalidatePublicPages } from '@/lib/revalidate';
import { validateGalleryPayload } from '@/lib/validation';
import { GalleryItemModel } from '@/models/GalleryItem';

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdminSession();
    const { id } = await params;
    const body = await request.json();
    const data = validateGalleryPayload({ ...(body as object), id });

    await connectToDatabase();
    const updated = await GalleryItemModel.findOneAndUpdate(
      { id },
      { $set: data },
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      return NextResponse.json(
        { error: 'Gallery item not found.' },
        { status: 404 }
      );
    }

    revalidatePublicPages();
    return NextResponse.json({ item: updated });
  } catch (error) {
    if (error instanceof Error && error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const message =
      error instanceof Error ? error.message : 'Failed to update gallery item.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdminSession();
    const { id } = await params;

    await connectToDatabase();
    const deleted = await GalleryItemModel.findOneAndDelete({ id }).lean();
    if (!deleted) {
      return NextResponse.json(
        { error: 'Gallery item not found.' },
        { status: 404 }
      );
    }

    revalidatePublicPages();
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof Error && error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json(
      { error: 'Failed to delete gallery item.' },
      { status: 500 }
    );
  }
}
