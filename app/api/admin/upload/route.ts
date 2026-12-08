import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth';
import { isR2StorageConfigured, uploadBufferToR2 } from '@/lib/r2';
import { slugify } from '@/lib/validation';

const ALLOWED_IMAGE_TYPES: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/avif': '.avif',
};

const ALLOWED_PDF_TYPES: Record<string, string> = {
  'application/pdf': '.pdf',
};

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_PDF_BYTES = 10 * 1024 * 1024;

export async function POST(request: Request) {
  try {
    await requireAdminSession();

    const formData = await request.formData();
    const file = formData.get('file');
    const folderRaw = formData.get('folder');

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'No file provided.' }, { status: 400 });
    }

    const mime = file.type;
    const isImage = mime in ALLOWED_IMAGE_TYPES;
    const isPdf = mime in ALLOWED_PDF_TYPES;

    if (!isImage && !isPdf) {
      return NextResponse.json(
        { error: 'Unsupported file type. Upload JPG, PNG, WebP, AVIF, or PDF.' },
        { status: 400 }
      );
    }

    const maxBytes = isPdf ? MAX_PDF_BYTES : MAX_IMAGE_BYTES;
    if (file.size > maxBytes) {
      return NextResponse.json(
        {
          error: `File exceeds ${isPdf ? '10 MB' : '5 MB'} upload limit.`,
        },
        { status: 400 }
      );
    }

    const ext = isImage ? ALLOWED_IMAGE_TYPES[mime] : ALLOWED_PDF_TYPES[mime];
    const folder =
      typeof folderRaw === 'string' && /^[a-z0-9-]+$/i.test(folderRaw)
        ? folderRaw.toLowerCase()
        : 'uploads';

    const baseName = slugify(path.parse(file.name).name) || 'asset';
    const fileName = `${baseName}-${Date.now()}${ext}`;
    const objectKey = `images/${folder}/${fileName}`;

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    if (isR2StorageConfigured()) {
      const result = await uploadBufferToR2({
        key: objectKey,
        body: buffer,
        contentType: mime,
      });

      const r2PublicBase = process.env.NEXT_PUBLIC_R2_PUBLIC_URL?.trim().replace(
        /\/+$/,
        ''
      );
      const url = result.url || (r2PublicBase ? `${r2PublicBase}/${objectKey}` : `/${objectKey}`);

      return NextResponse.json({
        ok: true,
        storage: 'cloudflare-r2',
        key: result.key,
        url,
      });
    }

    // Fallback to local public/ directory when R2 write keys are not yet configured
    const diskDir = path.resolve(process.cwd(), 'public', 'images', folder);
    await mkdir(diskDir, { recursive: true });
    await writeFile(path.join(diskDir, fileName), buffer);

    return NextResponse.json({
      ok: true,
      storage: 'local-public',
      key: objectKey,
      url: `/${objectKey}`,
    });
  } catch (error) {
    if (error instanceof Error && error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const message = error instanceof Error ? error.message : 'Upload failed.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
