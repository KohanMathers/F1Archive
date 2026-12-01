import 'server-only';

export interface Donate {
  url: string;
  message: string;
  bannerAfter: number;
}

const DEFAULT_MESSAGE = 'F1Archive is run by one person and paid for out of pocket. If you find it useful, a donation helps cover the server and storage.';

export function donate(): Donate | null {
  const on = (process.env.DONATE_ENABLED ?? 'false').trim().toLowerCase();
  if (!['true', '1', 'yes', 'on'].includes(on)) return null;
  const url = (process.env.DONATE_URL ?? '').trim();
  try {
    if (!['https:', 'http:'].includes(new URL(url).protocol)) return null;
  } catch {
    return null;
  }
  const after = Number.parseInt(process.env.DONATE_BANNER_AFTER_VISITS ?? '', 10);
  return {
    url,
    message: process.env.DONATE_MESSAGE?.trim() || DEFAULT_MESSAGE,
    bannerAfter: Number.isFinite(after) && after >= 0 ? after : 10,
  };
}
