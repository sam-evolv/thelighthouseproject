// The permanent record of the Wall of Light. Every star named on the site is
// written to a Supabase table (public.lighthouse_stars) through one validated
// database function, so a star lit tonight is still burning for every visitor,
// on every device, years from now. Seed stars stay in lib/registry.js.
//
// The key below is a public, read-only "anon" key: row-level security lets it
// read visible stars and call light_star(), and nothing else. To take a star
// down, set hidden = true on its row in the Supabase dashboard.

import { SEED_COUNT, buildSeedLights, placeStar, mulberry32, skyRegion, memberSlots, getStarById } from './registry';

const URL_BASE = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://qgkyuaagcrrynnkipbad.supabase.co';
const ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFna3l1YWFnY3JyeW5ua2lwYmFkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIwOTAwNTQsImV4cCI6MjA3NzY2NjA1NH0.XwrBWKO7_P2q5VstkfdRPneh1r7t9wCFyGbXrkRQ7Wc';

const HEADERS = { apikey: ANON_KEY, Authorization: 'Bearer ' + ANON_KEY, 'Content-Type': 'application/json' };
const COLS = 'no,tier,msg,name,for_name,label,members,gift,created_at';
const SEED_LEN = buildSeedLights().length;

/** Saved stars use their registry number as their id: Star No. 413 lives at /star/n413. */
export function savedId(no) { return 'n' + no; }

/**
 * Turn a database row into a light. Its place in the sky follows from its
 * number alone, so every visitor sees it in exactly the same spot, forever.
 */
export function rowToLight(r) {
  const idx = SEED_LEN + (r.no - SEED_COUNT - 1);
  const p = placeStar(idx, mulberry32(0x5eed + r.no * 131));
  const l = {
    id: savedId(r.no), no: r.no, tier: r.tier, msg: r.msg, name: r.name,
    forName: r.for_name || null, gift: !!r.gift, mine: false, place: '',
    date: (r.created_at || new Date().toISOString()).slice(0, 10),
    x: p.x, y: p.y, region: skyRegion(p.x, p.y),
  };
  if (r.tier === 'constellation') { l.label = r.label || r.for_name || r.name; l.members = r.members || []; }
  return l;
}

/** Every visible saved star, oldest first. */
export async function fetchSavedStars(init) {
  const res = await fetch(URL_BASE + '/rest/v1/lighthouse_stars?select=' + COLS + '&order=no.asc', Object.assign({ headers: HEADERS }, init || {}));
  if (!res.ok) throw new Error('stars ' + res.status);
  return (await res.json()).map(rowToLight);
}

/** One saved star by number (for /star/n413 pages and their link previews). */
export async function fetchSavedStar(no, init) {
  const res = await fetch(URL_BASE + '/rest/v1/lighthouse_stars?select=' + COLS + '&no=eq.' + (no | 0), Object.assign({ headers: HEADERS }, init || {}));
  if (!res.ok) return null;
  const rows = await res.json();
  return rows && rows[0] ? rowToLight(rows[0]) : null;
}

/** Write a new star to the wall. Resolves to its light (with its permanent number and id). */
export async function saveStar(d) {
  const res = await fetch(URL_BASE + '/rest/v1/rpc/light_star', {
    method: 'POST', headers: HEADERS, keepalive: true,
    body: JSON.stringify({
      p_tier: d.tier, p_msg: d.msg, p_name: d.name, p_for_name: d.forName || null,
      p_label: d.label || null, p_members: d.members && d.members.length ? d.members : null, p_gift: !!d.gift,
    }),
  });
  if (!res.ok) throw new Error('save ' + res.status);
  const rows = await res.json();
  const row = Array.isArray(rows) ? rows[0] : rows;
  return rowToLight(Object.assign({
    tier: d.tier, msg: d.msg, name: d.name, for_name: d.forName, label: d.label, members: d.members, gift: d.gift,
  }, row));
}

/**
 * Server-side lookup for /star/[id]: seed stars ('l8', 'l8-m2') come from the
 * registry, saved stars ('n413', 'n413-m2') from the database.
 */
export async function findStar(id) {
  const seed = getStarById(id);
  if (seed) return seed;
  const m = /^n(\d+)(?:-m(\d+))?$/.exec(id || '');
  if (!m) return null;
  let parent = null;
  try { parent = await fetchSavedStar(+m[1], { next: { revalidate: 300 } }); } catch (e) { return null; }
  if (!parent || m[2] === undefined) return parent;
  if (parent.tier !== 'constellation') return null;
  const sat = memberSlots(parent.members)[+m[2]];
  if (!sat) return null;
  return {
    msg: parent.msg, name: parent.name, date: parent.date, mine: false, gift: true,
    tier: 'member', forName: sat.name || null, no: parent.no, region: parent.region,
    constellation: parent.label || parent.forName || parent.name,
    id: id, x: parent.x + sat.dx, y: parent.y + sat.dy,
  };
}
