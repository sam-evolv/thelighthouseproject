const GOFUNDME = 'https://www.gofundme.com/f/help-us-secure-a-permanent-home-for-the-lighthouse-project';

// Windows of the house, lit one by one as the section scrolls into view.
const WINDOWS = [
  [110, 132], [148, 132], [226, 132], [264, 132],
  [110, 178], [148, 178], [226, 178], [264, 178],
];

export default function Home() {
  return (
    <section className="home" id="home" data-screen-label="Our new home" aria-label="Help us secure a permanent home">
      <div className="container">
        <div className="home-panel reveal">
          <div className="home-copy">
            <p className="section-label">Our new home</p>
            <h2>Every light needs a&nbsp;home.</h2>
            <p className="home-lede">Since January 2024, The Light House Project has grown into a place where people of all ages in Ballymun come to sing, write, heal and belong. Now we&rsquo;re raising funds to secure a permanent home, so the door stays open and the light stays on, for good.</p>
            <div className="home-cta">
              <a className="btn btn-primary btn-lg" href={GOFUNDME} target="_blank" rel="noopener">
                Help us build a home<span className="arr">→</span>
              </a>
              <span className="home-note">Every donation lights a window · via GoFundMe</span>
            </div>
          </div>

          <a className="home-art" href={GOFUNDME} target="_blank" rel="noopener" aria-label="Donate on GoFundMe to help secure a permanent home">
            <svg viewBox="0 0 400 300" role="img" aria-hidden="true">
              <defs>
                <radialGradient id="hmGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0" stopColor="#FFE3A3" stopOpacity=".9" />
                  <stop offset="1" stopColor="#F0B95F" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="hmSpill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#FFE3A3" stopOpacity=".55" />
                  <stop offset="1" stopColor="#F0B95F" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="hmWall" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#1B2B45" />
                  <stop offset="1" stopColor="#132038" />
                </linearGradient>
              </defs>

              {/* sky dust */}
              <g className="hm-stars">
                <circle cx="40" cy="40" r="1.2" /><circle cx="92" cy="22" r="1" /><circle cx="150" cy="54" r=".9" />
                <circle cx="214" cy="18" r="1.3" /><circle cx="300" cy="44" r="1" /><circle cx="356" cy="26" r="1.2" />
                <circle cx="372" cy="78" r=".9" /><circle cx="24" cy="96" r="1" />
              </g>

              {/* the beam from a distant lighthouse finding the house */}
              <path className="hm-beam" d="M400 70 L200 92 L200 104 Z" />

              {/* house */}
              <circle className="hm-aura" cx="200" cy="170" r="150" fill="url(#hmGlow)" />
              <path className="hm-house" d="M86 250 V120 L200 58 L314 120 V250 Z" fill="url(#hmWall)" />
              <path className="hm-roof" d="M74 124 L200 52 L326 124" />
              <rect className="hm-chimney" x="262" y="66" width="18" height="34" rx="2" />

              {/* round attic window: a lamp, like the lighthouse */}
              <circle className="hm-lamp" cx="200" cy="104" r="11" />

              {WINDOWS.map(([x, y], i) => (
                <rect key={i} className="hm-win" x={x} y={y} width="26" height="30" rx="3" style={{ '--d': `${0.5 + i * 0.28}s` }} />
              ))}

              {/* door, the last to light, spilling warmth onto the path */}
              <path className="hm-spill" d="M188 250 L212 250 L250 296 L150 296 Z" fill="url(#hmSpill)" />
              <path className="hm-door" d="M184 250 V200 a16 16 0 0 1 32 0 V250 Z" />

              <path className="hm-ground" d="M10 250 H390" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
