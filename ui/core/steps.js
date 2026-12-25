// Many cooks type a whole recipe's directions as one block. This breaks a block into steps, one sentence each, without changing a word.
const SHORT = /(?:^|[\s\d(])(?:tbsps?|tsps?|tbs|oz|lbs?|pkgs?|qts?|pts?|approx|min|mins|hrs?|no|vs|st|dr|mr|mrs|etc|in|c)\.$/i;
export function sentences(t) {
  const out = []; let from = 0;
  for (const m of t.matchAll(/[.!?]+["”’)]*\s+(?=["“(]?[A-Z0-9½¼¾⅓⅔])/g)) {
    const s = t.slice(from, m.index + m[0].length).trim(), next = t.slice(m.index + m[0].length); if (SHORT.test(s) || /^\d+[.)]$/.test(s) || (/^[\d½¼¾⅓⅔]/.test(next) && !/^\d{1,2}[.)]\s/.test(next)) || (s.match(/\(/g) || []).length > (s.match(/\)/g) || []).length) continue;
    out.push(s); from = m.index + m[0].length;
  }
  const last = t.slice(from).trim(); if (last) out.push(last);
  return out.reduce((a, s) => { if (a.length && s.split(/\s+/).length < 3) a[a.length - 1] += ' ' + s; else a.push(s); return a; }, []);   // "Enjoy!" isn't a step
}
export function stepLines(text) {
  const l = String(text || '').split(/\n+/).map(x => x.replace(/\*\*|__/g, '').trim()).filter(Boolean), real = l.filter(x => x.length > 60), few = real.length > 0 && l.length < 4 && real.reduce((s, x) => s + x.length, 0) / real.length > 150;
  return l.flatMap(x => { if (x.length < (few ? 120 : 330)) return [x]; const s = sentences(x); return s.length > 2 ? s : [x]; });
}
// Pages often hand over an intro cut off in the middle of a sentence. This drops the broken end.
export const whole = t => { t = String(t || '').trim(); if (!t || /[.!?…"”')\]]$/.test(t) || t.length < 200) return t; const i = Math.max(t.lastIndexOf('. '), t.lastIndexOf('! '), t.lastIndexOf('? ')); return i > 80 ? t.slice(0, i + 1) : t; };
