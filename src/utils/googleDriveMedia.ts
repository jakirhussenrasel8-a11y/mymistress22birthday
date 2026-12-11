/**
 * Extracts a Google Drive File ID from common share link formats:
 * - https://drive.google.com/file/d/FILE_ID/view?usp=sharing
 * - https://drive.google.com/open?id=FILE_ID
 * - https://drive.google.com/uc?id=FILE_ID&export=view
 * - https://drive.google.com/thumbnail?id=FILE_ID&sz=w1600
 */
export function extractGoogleDriveFileId(urlOrId: string): string | null {
  const trimmed = urlOrId.trim();
  if (!trimmed) return null;

  // Match /file/d/<ID>/ or /d/<ID>
  const pathMatch = trimmed.match(/\/(?:file\/)?d\/([a-zA-Z0-9_-]{15,})/);
  if (pathMatch?.[1]) {
    return pathMatch[1];
  }

  // Match ?id=<ID> or &id=<ID>
  const queryMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]{15,})/);
  if (queryMatch?.[1]) {
    return queryMatch[1];
  }

  return null;
}

/**
 * Returns ordered candidate image URLs. If the input is a Google Drive share link,
 * returns direct-render Drive thumbnail/CDN endpoints first.
 */
export function resolveImageCandidates(src: string): string[] {
  const trimmed = src.trim();
  if (!trimmed) return [];

  const driveId = extractGoogleDriveFileId(trimmed);
  if (driveId) {
    return [
      `https://drive.google.com/thumbnail?id=${driveId}&sz=w1600`,
      `https://lh3.googleusercontent.com/d/${driveId}=w1600`,
      `https://drive.google.com/uc?export=view&id=${driveId}`,
    ];
  }

  return [trimmed];
}

/**
 * Resolves a Google Drive share link into a direct audio streaming URL.
 */
export function resolveAudioUrl(src: string): string {
  const trimmed = src.trim();
  if (!trimmed) return '';

  const driveId = extractGoogleDriveFileId(trimmed);
  if (driveId) {
    return `https://docs.google.com/uc?export=download&id=${driveId}`;
  }

  return trimmed;
}
