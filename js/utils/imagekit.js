/**
 * ImageKit URL helpers.
 * Docs: https://docs.imagekit.io/features/image-transformations
 *
 * Appends a `tr` query param to an original ImageKit URL, so the CDN serves a
 * resized, re-encoded (WebP/AVIF where supported via f-auto) version.
 */

const DEFAULT_TR = 'f-auto,q-70';

export function ikUrl(url, transforms) {
  const joiner = url.includes('?') ? '&' : '?';
  return `${url}${joiner}tr=${transforms}`;
}

export function ikWidth(url, width, extra = DEFAULT_TR) {
  return ikUrl(url, `w-${width},${extra}`);
}

export function ikSrcset(url, widths, extra = DEFAULT_TR) {
  return widths.map((w) => `${ikWidth(url, w, extra)} ${w}w`).join(', ');
}
