import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongodb';
import { revalidatePublicPages } from '@/lib/revalidate';
import { validateCategoryPayload } from '@/lib/validation';
import { CategoryModel } from '@/models/Category';

export async function GET() {
  try {
    await requireAdminSession();
    await connectToDatabase();
    const categories = await CategoryModel.find()
      .sort({ sortOrder: 1, createdAt: 1 })
      .lean();
    return NextResponse.json({ categories });
  } catch (error) {
    if (error instanceof Error && error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json(
      { error: 'Failed to load categories.' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    await requireAdminSession();
    const body = await request.json();
    const data = validateCategoryPayload(body);

    await connectToDatabase();
    const created = await CategoryModel.create(data);
    revalidatePublicPages();

    return NextResponse.json({ category: created }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const message =
      error instanceof Error ? error.message : 'Failed to create category.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
