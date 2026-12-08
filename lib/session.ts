export const ADMIN_SESSION_COOKIE = 'sri_amman_admin_session';
export const SESSION_DURATION_SECONDS = 60 * 60 * 12; // 12 hours

export interface AdminSessionPayload {
  userId: string;
  email: string;
  name: string;
  role: 'admin';
  exp: number;
}

export function isAuthSecretConfigured(): boolean {
  return Boolean(process.env.AUTH_SECRET && process.env.AUTH_SECRET.trim().length >= 16);
}

function getSecretBytes(): Uint8Array {
  const secret = process.env.AUTH_SECRET?.trim();
  if (!secret || secret.length < 16) {
    throw new Error(
      'AUTH_SECRET must be configured with at least 16 characters in environment variables.'
    );
  }
  return new TextEncoder().encode(secret);
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(input: string): Uint8Array | null {
  try {
    const padded = input.replace(/-/g, '+').replace(/_/g, '/');
    const padLen = (4 - (padded.length % 4)) % 4;
    const base64 = padded + '='.repeat(padLen);
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

async function importHmacKey(): Promise<CryptoKey> {
  const secretBytes = getSecretBytes();
  return crypto.subtle.importKey(
    'raw',
    secretBytes as BufferSource,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

export async function signAdminToken(
  payload: Omit<AdminSessionPayload, 'exp'>
): Promise<string> {
  const fullPayload: AdminSessionPayload = {
    ...payload,
    exp: Math.floor(Date.now() / 1000) + SESSION_DURATION_SECONDS,
  };
  const encodedPayload = toBase64Url(
    new TextEncoder().encode(JSON.stringify(fullPayload))
  );
  const key = await importHmacKey();
  const signature = await crypto.subtle.sign(
    'HMAC',
    key,
    new TextEncoder().encode(encodedPayload)
  );
  const encodedSignature = toBase64Url(new Uint8Array(signature));
  return `${encodedPayload}.${encodedSignature}`;
}

export async function verifyAdminToken(
  token: string | undefined | null
): Promise<AdminSessionPayload | null> {
  if (!token || !isAuthSecretConfigured()) return null;

  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encodedPayload, encodedSignature] = parts;

  const sigBytes = fromBase64Url(encodedSignature);
  if (!sigBytes) return null;

  try {
    const key = await importHmacKey();
    const valid = await crypto.subtle.verify(
      'HMAC',
      key,
      sigBytes as BufferSource,
      new TextEncoder().encode(encodedPayload)
    );
    if (!valid) return null;

    const payloadBytes = fromBase64Url(encodedPayload);
    if (!payloadBytes) return null;
    const parsed = JSON.parse(
      new TextDecoder().decode(payloadBytes)
    ) as AdminSessionPayload;

    if (
      !parsed ||
      parsed.role !== 'admin' ||
      typeof parsed.exp !== 'number' ||
      parsed.exp < Math.floor(Date.now() / 1000)
    ) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}
