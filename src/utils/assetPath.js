/**
 * Resolves files from /public so they work in Vite dev ("/") and
 * on GitHub Pages ("/LNS-Developer-Portfolio/") without hardcoding paths.
 */
export const PUBLIC_BASE = (import.meta.env?.BASE_URL || '/').replace(/\/?$/, '/');

export function assetPath(relativePath) {
  return `${PUBLIC_BASE}${String(relativePath).replace(/^\/+/, '')}`;
}
