import site from '../data/site.json';

export type Lang = 'en' | 'ko';
export type L10n = { en: string; ko: string };

/** Prefix a site path with the deployment base (works for /, /repo/ and custom domains). */
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  return base + (path.startsWith('/') ? path : '/' + path);
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Turn a data string into safe HTML.
 * Supports **bold**, *italic*, [text](url) and the placeholders
 * {school} {college} {department} {email}, which come from site.json.
 */
export function rich(text: string, lang: Lang): string {
  const a = site.affiliation;
  const filled = text
    .replace(/\{school\}/g, a.school[lang])
    .replace(/\{college\}/g, a.college[lang])
    .replace(/\{department\}/g, a.department[lang])
    .replace(/\{email\}/g, `[${site.email}](mailto:${site.email})`);
  return esc(filled)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/\*(.+?)\*/g, '<i>$1</i>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a class="ul" href="$2">$1</a>');
}

/** Bold the names of lab members in an author list. */
export function boldMembers(authors: string, names: string[]): string {
  let html = esc(authors);
  for (const n of names) html = html.split(esc(n)).join(`<b class="me">${esc(n)}</b>`);
  return html;
}
