/**
 * Helpers for normalizing Google Drive links and relative static asset paths
 * so images, iframe video embeds, and audio files load reliably across
 * dev servers and static deployments (e.g., Wasmer with `base: './'`).
 */

export function extractGoogleDriveFileId(rawUrl: string): string | null {
  const url = rawUrl.trim();
  if (!url) return null;

  // https://drive.google.com/file/d/FILE_ID/...
  const filePathMatch = url.match(/drive\.google\.com\/file\/d\/([^/?#]+)/i);
  if (filePathMatch?.[1]) {
    return filePathMatch[1];
  }

  // https://drive.google.com/open?id=FILE_ID or /uc?id=FILE_ID or /thumbnail?id=FILE_ID
  const queryIdMatch = url.match(
    /drive\.google\.com\/(?:open|uc|thumbnail)\?[^#]*\bid=([^&#]+)/i
  );
  if (queryIdMatch?.[1]) {
    return queryIdMatch[1];
  }

  // https://lh3.googleusercontent.com/d/FILE_ID
  const lh3Match = url.match(/lh3\.googleusercontent\.com\/d\/([^/?#=]+)/i);
  if (lh3Match?.[1]) {
    return lh3Match[1];
  }

  return null;
}

export function normalizeRelativeAssetPath(rawPath: string): string {
  const trimmed = rawPath.trim();
  if (!trimmed) return '';

  // Keep full URLs, data URIs, blob URIs, and already-relative paths intact
  if (
    /^(https?:)?\/\//i.test(trimmed) ||
    trimmed.startsWith('data:') ||
    trimmed.startsWith('blob:') ||
    trimmed.startsWith('./') ||
    trimmed.startsWith('../')
  ) {
    return trimmed;
  }

  // Convert root-relative "/assets/..." into "./assets/..." for `base: './'` builds
  if (trimmed.startsWith('/')) {
    return `.${trimmed}`;
  }

  return `./${trimmed}`;
}

export function resolveDriveImageUrl(rawUrl: string): string {
  const url = rawUrl.trim();
  if (!url) return '';

  const driveId = extractGoogleDriveFileId(url);
  if (driveId) {
    return `https://lh3.googleusercontent.com/d/${driveId}`;
  }

  return normalizeRelativeAssetPath(url);
}

export function resolveDriveVideoUrl(rawUrl: string): string {
  const url = rawUrl.trim();
  if (!url) return '';

  const driveId = extractGoogleDriveFileId(url);
  if (driveId) {
    return `https://drive.google.com/file/d/${driveId}/preview`;
  }

  return normalizeRelativeAssetPath(url);
}

export function resolveAudioAssetUrl(rawUrl: string): string {
  const url = rawUrl.trim();
  if (!url) return '';

  // If a Google Drive link is ever provided for audio, route via Drive's direct media stream
  // or local public/ fallback; prefer local files inside public/ for reliable mobile playback.
  const driveId = extractGoogleDriveFileId(url);
  if (driveId) {
    return `https://drive.google.com/uc?export=download&id=${driveId}`;
  }

  return normalizeRelativeAssetPath(url);
}
