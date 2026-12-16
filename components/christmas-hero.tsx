import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { christmasDisplay } from "@/lib/christmas-font";
import { blackFridayOffer, christmasSeason } from "@/lib/promo";
import { christmasCategories } from "@/lib/christmas-categories";
import { siteIdentity } from "@/lib/site-identity";
import styles from "./christmas-hero.module.css";

// Deterministic values (no Math.random) so server and client markup match.
const flakes = Array.from({ length: 30 }, (_, i) => ({
  x: `${(i * 37 + 11) % 100}%`,
  s: `${3 + ((i * 7) % 5)}px`,
  d: `${11 + ((i * 5) % 9)}s`,
  delay: `-${(i * 3) % 14}s`,
  o: 0.35 + ((i * 13) % 5) * 0.12,
  sway: `${((i % 2 ? 1 : -1) * (12 + ((i * 11) % 26)))}px`,
  b: i % 4 === 0 ? "1px" : "0px",
}));

const stars = [
  { x: "9%", y: "30%", s: "10px", d: "3.4s", delay: "0s" },
  { x: "17%", y: "52%", s: "7px", d: "4.1s", delay: "1.1s" },
  { x: "26%", y: "22%", s: "8px", d: "3.7s", delay: "0.6s" },
  { x: "83%", y: "26%", s: "11px", d: "3.9s", delay: "0.3s" },
  { x: "91%", y: "48%", s: "7px", d: "4.4s", delay: "1.6s" },
  { x: "74%", y: "18%", s: "7px", d: "3.2s", delay: "2s" },
  { x: "6%", y: "62%", s: "6px", d: "4.8s", delay: "0.9s" },
  { x: "95%", y: "66%", s: "8px", d: "3.6s", delay: "1.3s" },
];

const baubles = [
  { side: "left", at: "5.5%", w: "clamp(2.75rem, 5.4vw, 4.5rem)", string: 120, color: "red", delay: "0s" },
  { side: "left", at: "12.5%", w: "clamp(2rem, 3.6vw, 3rem)", string: 62, color: "gold", delay: "-2s" },
  { side: "right", at: "12.5%", w: "clamp(2rem, 3.6vw, 3rem)", string: 62, color: "gold", delay: "-1s" },
  { side: "right", at: "5.5%", w: "clamp(2.75rem, 5.4vw, 4.5rem)", string: 120, color: "red", delay: "-3s" },
] as const;


function Bauble({ color, string }: { color: "red" | "gold"; string: number }) {
  const [light, mid, dark] =
    color === "red" ? ["#e0615b", "#c0403c", "#8f2727"] : ["#f5dc9c", "#e2bd6e", "#b98f45"];
  const id = `b-${color}`;
  return (
    <svg viewBox={`0 0 100 ${string + 118}`} aria-hidden="true">
      <defs>
        <radialGradient id={id} cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor={light} />
          <stop offset="0.55" stopColor={mid} />
          <stop offset="1" stopColor={dark} />
        </radialGradient>
      </defs>
      <line x1="50" y1="-400" x2="50" y2={string} stroke="#d9b062" strokeWidth="1.5" strokeOpacity="0.75" />
      <rect x="40" y={string} width="20" height="14" rx="3" fill="#e2bd6e" />
      <circle cx="50" cy={string + 64} r="50" fill={`url(#${id})`} />
      <path
        d={`M50 ${string + 34} v 22 M39 ${string + 45} h 22`}
        stroke="#fff6dc"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.85"
      />
      <ellipse cx="33" cy={string + 44} rx="9" ry="14" fill="#fff" opacity="0.22" transform={`rotate(25 33 ${string + 44})`} />
    </svg>
  );
}

function Sprig() {
  // A pine branch drawn from the corner inwards: spine plus mirrored needles.
  const needles = Array.from({ length: 34 }, (_, i) => {
    const t = i / 33;
    const x = 4 + t * 205;
    const y = 2 + t * 70 + Math.sin(t * 3) * 5;
    const len = 38 - t * 20;
    return { x, y, len };
  });
  return (
    <svg viewBox="0 0 220 130" aria-hidden="true" fill="none" strokeLinecap="round">
      <path d="M4 2 C 70 10, 150 40, 212 78" stroke="#2d6a4b" strokeWidth="3" />
      {needles.map((n, i) => (
        <g key={i} stroke={i % 3 === 0 ? "#4f9570" : "#3b7c5a"} strokeWidth="2">
          <line x1={n.x} y1={n.y} x2={n.x - n.len * 0.35} y2={n.y + n.len} />
          <line x1={n.x} y1={n.y} x2={n.x + n.len * 0.45} y2={n.y + n.len * 0.82} />
          <line x1={n.x} y1={n.y} x2={n.x - n.len * 0.1} y2={n.y - n.len * 0.55} strokeOpacity="0.7" />
        </g>
      ))}
      {[0.18, 0.42, 0.66, 0.86].map((t, i) => (
        <circle key={i} cx={4 + t * 205 + 3} cy={2 + t * 70 + Math.sin(t * 3) * 5 + 9} r="4.5" fill="#c0403c" />
      ))}
    </svg>
  );
}

function House() {
  const roofLeft = "10,205 400,30 400,72 30,225";
  const roofRight = "790,205 400,30 400,72 770,225";
  return (
    <svg viewBox="0 0 800 262" role="img" aria-label="Illustration of a house with a red roof and glowing windows">
      <defs>
        <pattern id="stripeL" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
          <rect width="26" height="26" fill="#bb4640" />
          <rect width="5" height="26" fill="#f0c9a8" opacity="0.8" />
        </pattern>
        <pattern id="stripeR" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(24)">
          <rect width="26" height="26" fill="#bb4640" />
          <rect width="5" height="26" fill="#f0c9a8" opacity="0.8" />
        </pattern>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7efd6" />
          <stop offset="1" stopColor="#e9dcb4" />
        </linearGradient>
        <radialGradient id="warm" cx="50%" cy="50%" r="60%">
          <stop offset="0" stopColor="#ffe9a8" />
          <stop offset="1" stopColor="#e2bd6e" />
        </radialGradient>
      </defs>

      {/* wings, then gable wall, then roof on top */}
      <rect x="48" y="214" width="52" height="48" fill="#d3ad6a" />
      <rect x="700" y="214" width="52" height="48" fill="#d3ad6a" />
      <polygon points="100,262 100,196 400,75 700,196 700,262" fill="url(#wall)" />

      {/* windows */}
      {[150, 550].map((x) => (
        <g key={x}>
          <rect x={x} y="190" width="100" height="58" rx="5" fill="#2f5a4d" />
          <rect x={x} y="190" width="100" height="58" rx="5" fill="url(#warm)" className={styles.glow} />
          <path d={`M${x + 50} 190 v58 M${x} 219 h100`} stroke="#d9b062" strokeWidth="4" />
          <rect x={x} y="190" width="100" height="58" rx="5" fill="none" stroke="#c9a15a" strokeWidth="2" />
        </g>
      ))}
      {/* door with a wreath */}
      <rect x="352" y="168" width="96" height="94" rx="4" fill="#2f5a4d" />
      <circle cx="400" cy="206" r="15" fill="none" stroke="#4f9570" strokeWidth="7" />
      <circle cx="400" cy="206" r="15" fill="none" stroke="#c0403c" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" />
      <circle cx="400" cy="233" r="3.5" fill="#e2bd6e" />

      {/* roof */}
      <polygon points={roofLeft} fill="url(#stripeL)" />
      <polygon points={roofRight} fill="url(#stripeR)" />
      <polyline points="10,205 400,30 790,205" fill="none" stroke="#e7a99a" strokeWidth="3" strokeLinejoin="round" />

      {/* star on the ridge */}
      <path
        className={styles.apex}
        d="M400 6 L406 24 L424 30 L406 36 L400 54 L394 36 L376 30 L394 24 Z"
        fill="#f6dc96"
      />
    </svg>
  );
}

/**
 * `compact` is the /christmas page version: same sky, no house or product card,
 * and a call button in place of the store link.
 */
export function ChristmasHero({ compact = false }: { compact?: boolean }) {
  const { greeting, subGreeting, blessing, thanks, motto } = christmasSeason;
  const [first, second] = greeting.split(" ");

  return (
    <section
      className={`${styles.hero} ${compact ? styles.compact : ""} ${christmasDisplay.variable}`}
      aria-labelledby="christmas-title"
    >
      <div className={styles.frame} aria-hidden="true" />

      <div className={styles.snow} aria-hidden="true">
        {flakes.map((f, i) => (
          <span
            key={i}
            className={styles.flake}
            style={{
              "--x": f.x, "--s": f.s, "--d": f.d, "--delay": f.delay,
              "--o": f.o, "--sway": f.sway, "--b": f.b,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {stars.map((st, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={styles.star}
          style={{ "--x": st.x, "--y": st.y, "--s": st.s, "--d": st.d, "--delay": st.delay } as React.CSSProperties}
        />
      ))}

      <div className={`${styles.sprig} ${styles.sprigLeft}`}><Sprig /></div>
      <div className={`${styles.sprig} ${styles.sprigRight}`}><Sprig /></div>

      {baubles.map((b, i) => (
        <div
          key={i}
          className={styles.bauble}
          style={{
            "--w": b.w,
            "--delay": b.delay,
            ...(b.side === "left" ? { "--left": b.at } : { "--right": b.at }),
          } as unknown as React.CSSProperties}
        >
          <Bauble color={b.color} string={b.string} />
        </div>
      ))}

      <div className={styles.content}>
        <div className={styles.brand}>
          <svg width="44" height="26" viewBox="0 0 44 26" fill="none" stroke="#e2bd6e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2 24 22 4l20 20" />
            <path d="M10 24 22 12l12 12" />
          </svg>
          <span className={styles.brandName}>God&rsquo;s Promise Group</span>
          <span className={styles.motto}>{motto}</span>
        </div>

        <h1 id="christmas-title" className={styles.title}>
          <span className={styles.merry}>{first}</span>
          <span className={styles.christmas}>{second}</span>
        </h1>

        <p className={styles.kicker}>{subGreeting}</p>
        <p className={styles.blessing}>
          {blessing}
          <br />
          {thanks}
        </p>

        <div className={styles.actions}>
          <Link href="/contact" className={styles.primary}>
            Get a quote <ArrowRight size={18} aria-hidden="true" />
          </Link>
          {compact ? (
            <a href={`tel:${siteIdentity.phoneE164}`} className={styles.secondary}>
              Call {siteIdentity.phoneDisplay}
            </a>
          ) : (
            <Link href="/store" className={styles.secondary}>
              Shop online
            </Link>
          )}
        </div>

        {blackFridayOffer.enabled && (
          <Link href={blackFridayOffer.path} className={styles.offer}>
            <span className={styles.offerDot} aria-hidden="true" />
            {blackFridayOffer.name}: {blackFridayOffer.discountLabel} · ends {blackFridayOffer.endsLabel}
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        )}
      </div>

      {!compact && (
        <>
          <div className={styles.house}>
            <House />
          </div>

          <div className={styles.card}>
            <h2 className={styles.cardTitle}>Quality roofing materials</h2>
            <div className={styles.grid}>
              {christmasCategories.map((c) => (
                <Link key={c.title} href={c.href} className={styles.cell}>
                  <span className={styles.cellTitle}>{c.title}</span>
                  <span className={styles.cellList}>{c.items}</span>
                </Link>
              ))}
            </div>
            <p className={styles.services}>Supply • Installation • Nationwide delivery</p>
            <p className={styles.branches}>Lagos • Enugu • Imo</p>
          </div>
        </>
      )}
    </section>
  );
}
