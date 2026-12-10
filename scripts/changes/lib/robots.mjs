// @ts-check
/**
 * robots.txt as RFC 9309 reads it: the group for our product token (FineguideFactCheck), else the "*" group; Allow and
 * Disallow with * and $; the longest matching rule wins and Allow wins a tie. A robots.txt that answers 4xx means no
 * rules; a 5xx or no answer means "do not read this site" this run. Crawl-delay is honoured (never under 1 second).
 */

/** @typedef {{ allow: boolean, path: string }} Rule */
/** @typedef {{ rules: Rule[], delay: number | null, unreachable?: boolean }} Robots */

/**
 * @param {string} text
 * @param {string} token our product token, lower case
 * @returns {Robots}
 */
export function parseRobots(text, token) {
  /** @type {Array<{ agents: string[], rules: Rule[], delay: number | null }>} */
  const groups = [];
  /** @type {{ agents: string[], rules: Rule[], delay: number | null } | null} */
  let cur = null;
  let lastWasAgent = false;
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.replace(/#.*$/, '').trim();
    if (!line) continue;
    const m = /^([a-z-]+)\s*:\s*(.*)$/i.exec(line);
    if (!m) continue;
    const key = m[1].toLowerCase();
    const value = m[2].trim();
    if (key === 'user-agent') {
      if (!cur || !lastWasAgent) {
        cur = { agents: [], rules: [], delay: null };
        groups.push(cur);
      }
      cur.agents.push(value.toLowerCase());
      lastWasAgent = true;
      continue;
    }
    lastWasAgent = false;
    if (!cur) continue;
    if (key === 'allow' || key === 'disallow') {
      if (key === 'disallow' && value === '') continue;
      cur.rules.push({ allow: key === 'allow', path: value });
    } else if (key === 'crawl-delay') {
      const d = Number(value);
      if (Number.isFinite(d) && d >= 0) cur.delay = d;
    }
  }
  const mine = groups.filter((g) => g.agents.some((a) => a !== '*' && token.startsWith(a)));
  const chosen = mine.length ? mine : groups.filter((g) => g.agents.includes('*'));
  return { rules: chosen.flatMap((g) => g.rules), delay: chosen.map((g) => g.delay).find((d) => d != null) ?? null };
}

/** @param {string} pattern */
function toRegex(pattern) {
  const anchored = pattern.endsWith('$');
  const body = (anchored ? pattern.slice(0, -1) : pattern)
    .split('*')
    .map((p) => p.replace(/[.+?^${}()|[\]\\]/g, '\\$&'))
    .join('.*');
  return new RegExp(`^${body}${anchored ? '$' : ''}`);
}

/**
 * Whether robots.txt lets us read a path (with its query).
 * @param {Robots} robots
 * @param {string} pathAndQuery
 */
export function allowed(robots, pathAndQuery) {
  if (robots.unreachable) return false;
  let path = pathAndQuery;
  try {
    path = decodeURI(pathAndQuery);
  } catch {}
  /** @type {Rule | null} */
  let best = null;
  for (const r of robots.rules) {
    if (!r.path) continue;
    let p = r.path;
    try {
      p = decodeURI(r.path);
    } catch {}
    if (!toRegex(p).test(path)) continue;
    if (!best || p.length > best.path.length || (p.length === best.path.length && r.allow && !best.allow)) best = { allow: r.allow, path: p };
  }
  return best ? best.allow : true;
}
