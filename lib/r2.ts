import {
  DeleteObjectCommand,
  ListObjectsV2Command,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';

function getR2Env() {
  const accountId = process.env.R2_ACCOUNT_ID?.trim();
  const accessKeyId = process.env.R2_ACCESS_KEY_ID?.trim();
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY?.trim();
  const bucketName = process.env.R2_BUCKET_NAME?.trim();
  const publicUrl = process.env.NEXT_PUBLIC_R2_PUBLIC_URL?.trim().replace(/\/+$/, '');

  return { accountId, accessKeyId, secretAccessKey, bucketName, publicUrl };
}

export function isR2StorageConfigured(): boolean {
  const { accountId, accessKeyId, secretAccessKey, bucketName } = getR2Env();
  return Boolean(accountId && accessKeyId && secretAccessKey && bucketName);
}

/**
 * Creates a server-side S3-compatible client for Cloudflare R2 Storage.
 * Never import this module into Client Components.
 */
export function createR2Client(): S3Client {
  const { accountId, accessKeyId, secretAccessKey } = getR2Env();
  if (!accountId || !accessKeyId || !secretAccessKey) {
    throw new Error(
      'Cloudflare R2 credentials (R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY) are not configured.'
    );
  }

  return new S3Client({
    region: 'auto',
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId,
      secretAccessKey,
    },
  });
}

export async function uploadBufferToR2(params: {
  key: string;
  body: Buffer | Uint8Array;
  contentType: string;
  cacheControl?: string;
}): Promise<{ key: string; url: string | null }> {
  const { bucketName, publicUrl } = getR2Env();
  if (!bucketName) {
    throw new Error('R2_BUCKET_NAME is not configured.');
  }

  const client = createR2Client();
  const normalizedKey = params.key.replace(/^\/+/, '');

  await client.send(
    new PutObjectCommand({
      Bucket: bucketName,
      Key: normalizedKey,
      Body: params.body,
      ContentType: params.contentType,
      CacheControl: params.cacheControl ?? 'public, max-age=31536000, immutable',
    })
  );

  return {
    key: normalizedKey,
    url: publicUrl ? `${publicUrl}/${normalizedKey}` : null,
  };
}

export async function deleteObjectFromR2(key: string): Promise<void> {
  const { bucketName } = getR2Env();
  if (!bucketName) {
    throw new Error('R2_BUCKET_NAME is not configured.');
  }

  const client = createR2Client();
  await client.send(
    new DeleteObjectCommand({
      Bucket: bucketName,
      Key: key.replace(/^\/+/, ''),
    })
  );
}

export async function listR2Objects(prefix = 'images/'): Promise<string[]> {
  const { bucketName } = getR2Env();
  if (!bucketName) {
    throw new Error('R2_BUCKET_NAME is not configured.');
  }

  const client = createR2Client();
  const response = await client.send(
    new ListObjectsV2Command({
      Bucket: bucketName,
      Prefix: prefix,
    })
  );

  return (response.Contents ?? [])
    .map((item) => item.Key)
    .filter((key): key is string => Boolean(key));
}
