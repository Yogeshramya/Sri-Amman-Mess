/**
 * Media resolution helper supporting Cloudflare R2 public URLs with seamless
 * fallback to local assets in `/public`.
 *
 * When `NEXT_PUBLIC_R2_PUBLIC_URL` is configured (e.g. `https://media.sriammanmess.in`),
 * relative paths like `/images/fish-fry/signature-fish-fry.jpg` resolve to
 * `https://media.sriammanmess.in/images/fish-fry/signature-fish-fry.jpg`.
 */
export function resolveMediaUrl(assetPath: string): string {
  if (!assetPath) return '';
  if (assetPath.startsWith('http://') || assetPath.startsWith('https://')) {
    return assetPath;
  }

  const r2Base = process.env.NEXT_PUBLIC_R2_PUBLIC_URL?.trim().replace(/\/+$/, '');
  if (!r2Base) {
    return assetPath;
  }

  const normalizedPath = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
  return `${r2Base}${normalizedPath}`;
}

export function isR2Configured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_R2_PUBLIC_URL?.trim());
}
