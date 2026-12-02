// The permanent record of the Wall of Light (Supabase: public.lighthouse_stars).
// A star is held, hidden, when its donor heads to GoFundMe. A database job
// (lighthouse_sync_now, every 30s, and every few seconds while a donor waits; it bypasses GoFundMe's 5-minute feed cache) reads the
// campaigns' public donation feeds and lights the star the moment a matching gift of
// EUR 5+ lands: same name, or the name/amount the donor gives as a claim. The
// gift sets the brightness (EUR 15 Guiding Star, EUR 50 Beacon). Live stars are
// numbered from 1 and kept forever, for every visitor on every device. The
// example star lives in lib/registry.js.
//
// The key below is a public, read-only "anon" key: row-level security lets it
// read visible stars and call light_star(), and nothing else. To take a star
// down, set hidden = true on its row in the Supabase dashboard.

import { placeStar, mulberry32, skyRegion, memberSlots, getStarById } from './registry';

const URL_BASE = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://qgkyuaagcrrynnkipbad.supabase.co';
const ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFna3l1YWFnY3JyeW5ua2lwYmFkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIwOTAwNTQsImV4cCI6MjA3NzY2NjA1NH0.XwrBWKO7_P2q5VstkfdRPneh1r7t9wCFyGbXrkRQ7Wc';

const HEADERS = { apikey: ANON_KEY, Authorization: 'Bearer ' + ANON_KEY, 'Content-Type': 'application/json' };
const COLS = 'no,tier,msg,name,for_name,label,members,gift,lit_at';

/** Saved stars use their registry number as their id: Star No. 12 lives at /star/n12. */
export function savedId(no) { return 'n' + no; }

/**
 * Turn a database row into a light. Its place in the sky follows from its
 * number alone, so every visitor sees it in exactly the same spot, forever.
 */
export function rowToLight(r) {
  // slot 0 belongs to the example star; Star No. 1 takes slot 1, and so on
  const p = placeStar(r.no, mulberry32(0x5eed + r.no * 131));
  const l = {
    id: savedId(r.no), no: r.no, tier: r.tier, msg: r.msg, name: r.name,
    forName: r.for_name || null, gift: !!r.gift, mine: false, place: '',
    date: (r.lit_at || r.created_at || new Date().toISOString()).slice(0, 10),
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

/** One saved star by number (for /star/n12 pages and their link previews). */
export async function fetchSavedStar(no, init) {
  const res = await fetch(URL_BASE + '/rest/v1/lighthouse_stars?select=' + COLS + '&no=eq.' + (no | 0), Object.assign({ headers: HEADERS }, init || {}));
  if (!res.ok) return null;
  const rows = await res.json();
  return rows && rows[0] ? rowToLight(rows[0]) : null;
}

function rpc(name, body) {
  return fetch(URL_BASE + '/rest/v1/rpc/' + name, { method: 'POST', headers: HEADERS, keepalive: true, body: JSON.stringify(body) })
    .then(function (res) { if (!res.ok) throw new Error(name + ' ' + res.status); return res.status === 204 ? null : res.json(); });
}

/**
 * Hold a new star while its gift is on the way. The star stays hidden from
 * the Wall until a matching GoFundMe donation of EUR 5+ is seen; resolves to
 * the secret token this browser uses to follow it.
 */
export function saveStar(d) {
  return rpc('light_star', {
    p_tier: d.tier, p_msg: d.msg, p_name: d.name, p_for_name: d.forName || null,
    p_label: d.label || null, p_members: d.members && d.members.length ? d.members : null, p_gift: !!d.gift,
    p_donor_name: d.donorName || null,
    p_held_at: d.heldAt || null,
  });
}

/** Has the gift landed? Resolves to { live, no, tier, lit_at, donation_amount } or null. */
export function starStatus(token) {
  return rpc('star_status', { p_token: token }).then(function (rows) { return rows && rows[0] ? rows[0] : null; });
}

/** "I gave anonymously / under another name": a hint that helps find the gift. */
export function claimStar(token, name, amount, anonymous) {
  return rpc('claim_star', { p_token: token, p_name: name || null, p_amount: amount || null, p_anonymous: !!anonymous });
}

/** A pending draft plus its confirmed status, as a light ready for the sky. */
export function liveLight(d, st) {
  return rowToLight({
    no: st.no, tier: st.tier, msg: d.msg, name: d.name, for_name: d.forName || null,
    label: d.label || null, members: st.tier === 'constellation' ? d.members : null, gift: d.gift, lit_at: st.lit_at,
  });
}

/**
 * Server-side lookup for /star/[id]: the example star comes from the
 * registry, saved stars ('n12', 'n12-m2') from the database.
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
