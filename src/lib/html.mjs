/**
 * Minimal, dependency-free HTML templating.
 *
 * html`...` escapes every interpolated value unless it is itself the result
 * of html`` or raw(). Arrays are joined. null/undefined/false render nothing.
 */
class Safe {
  constructor(value) { this.value = value; }
  toString() { return this.value; }
}

export const raw = (s) => new Safe(String(s ?? ''));

export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function render(v) {
  if (v == null || v === false) return '';
  if (Array.isArray(v)) return v.map(render).join('');
  if (v instanceof Safe) return v.value;
  return esc(v);
}

export function html(strings, ...values) {
  let out = '';
  strings.forEach((s, i) => {
    out += s;
    if (i < values.length) out += render(values[i]);
  });
  return new Safe(out);
}

/**
 * Inline markdown: **bold**, *em*, `code`, [label](href).
 * Input is escaped first, so content cannot inject markup.
 */
export function inline(text) {
  let s = esc(text ?? '');
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
    const ext = /^https?:\/\//.test(href);
    return `<a href="${href}"${ext ? ' rel="noopener"' : ''}>${label}</a>`;
  });
  return raw(s);
}

/** Plain text version of inline markdown (for meta tags and JSON-LD). */
export function plain(text) {
  return String(text ?? '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*`]/g, '');
}
