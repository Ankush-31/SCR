/**
 * Resolves static public asset paths cleanly for both root hosting
 * (local dev / Netlify '/') and GitHub Pages subpath hosting ('/SCR/').
 */
export function assetUrl(path) {
  const base = import.meta.env.BASE_URL || '/';
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}
