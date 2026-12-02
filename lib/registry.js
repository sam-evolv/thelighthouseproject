// The star registry: tiers, regions and sky geometry shared by the client sky
// engine and the server-rendered /star/[id] pages. Placement uses a seeded
// PRNG instead of Math.random so both sides agree on where every star lives.
// The stars themselves live in the database (lib/stars.js).

export const CX = 1600;
export const CY = 1100;

export const TIER = {
  spark: { amt: 5, label: 'Spark', size: 9 },
  star: { amt: 15, label: 'Guiding Star', size: 17 },
  beacon: { amt: 50, label: 'Beacon', size: 34 },
  constellation: { amt: 150, label: 'Constellation', size: 26 },
};

// what each tier keeps lit — placeholder equivalences, to be replaced with
// figures the charity can stand over (see Open Questions in the handoff)
export const IMPACT = {
  spark: 'a week of Kids Club for one child',
  star: 'a month of choir for one young voice',
  beacon: 'a seat in a psychologist-led workshop',
  constellation: 'a teen’s full 12 weeks of Be The Light',
};

// the sky is mapped: six skies named for the places of Ballymun
export const REGIONS = [
  { a: -90, name: 'Poppintree' },
  { a: -30, name: 'Santry' },
  { a: 30, name: 'Coultry' },
  { a: 90, name: 'Shangan' },
  { a: 150, name: 'Sillogue' },
  { a: -150, name: 'Balcurris' },
];


// small deterministic PRNG (mulberry32)
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// place stars in a centered galaxy cluster (golden-angle phyllotaxis) so the
// opening view lands on a dense, beautiful group of lights — never empty space
export function placeStar(i, rnd) {
  rnd = rnd || Math.random;
  const r = 78 * Math.sqrt(i + 1);
  const a = (i + 1) * 2.399963;
  return {
    x: CX + r * Math.cos(a) + (rnd() * 30 - 15),
    y: CY + r * Math.sin(a) * 0.66 + (rnd() * 26 - 13),
  };
}

export function skyRegion(x, y) {
  const ang = (Math.atan2(y - CY, x - CX) * 180) / Math.PI;
  let best = REGIONS[0];
  let bd = 1e9;
  REGIONS.forEach(function (r) {
    const d = Math.abs(((((ang - r.a) % 360) + 540) % 360) - 180);
    if (d < bd) { bd = d; best = r; }
  });
  return best.name;
}

export function regionPhrase(l) { return 'the ' + (l.region || 'Ballymun') + ' sky'; }
export function starName(l) { return l.forName || l.label || null; }
export function displayName(l) { return starName(l) || l.name; }

// satellite slots for a constellation's member stars (pure geometry, no randomness)
export function memberSlots(members) {
  const names = members && members.length ? members : ['', '', '', '', '', ''];
  const n = names.length;
  const sat = [];
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2 + 0.4;
    const rr = 56 + (k % 3) * 16;
    sat.push({ dx: Math.cos(a) * rr, dy: Math.sin(a) * rr * 0.82, name: names[k] });
  }
  return sat;
}

/**
 * The example star: the one light in the sky before anyone has named theirs.
 * It shows what a named star looks like and invites people to light their own.
 * It is never counted and never numbered; real stars are numbered from 1.
 */
export const EXAMPLE_ID = 'example';
export function buildExampleStar() {
  // just up and to the left of the Lighthouse, clear of its label and of the
  // spiral where real stars gather
  const p = { x: CX - 250, y: CY - 170 };
  return {
    id: EXAMPLE_ID, example: true, tier: 'star', mine: false, gift: false,
    msg: 'Your words, written into the night sky over Ballymun.',
    name: 'you', forName: 'Someone you love', place: '',
    date: new Date().toISOString().slice(0, 10), no: null,
    x: p.x, y: p.y, region: skyRegion(p.x, p.y),
  };
}

/** Server-side lookup for /star/[id]: the example star. Saved stars come from findStar() in lib/stars.js. */
export function getStarById(id) {
  return id === EXAMPLE_ID ? buildExampleStar() : null;
}
