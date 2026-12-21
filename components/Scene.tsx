// Illustrated stand-ins for real estate photography.
// Pass a `src` to <Photo> to swap in a licensed photo later (put the file in /public).
import type { ReactElement } from "react";
import type { SceneVariant } from "@/lib/data";

const C = {
  far: "#1C3F69",
  mid: "#143257",
  near: "#0A2140",
  ground: "#061529",
  wall: "#E7EEF6",
  wallShade: "#C3D1E2",
  roof: "#0A2140",
  glass: "#3B5F8C",
  light: "#FFD27A",
  green: "#62B81A",
};

function Windows({ x, y, w, h, seed = 0 }: { x: number; y: number; w: number; h: number; seed?: number }) {
  const cols = Math.max(2, Math.floor(w / 60));
  const rows = Math.max(1, Math.floor(h / 62));
  const gw = w / cols;
  const gh = h / rows;
  const out: ReactElement[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const ww = Math.min(28, gw * 0.46);
      const wh = Math.min(36, gh * 0.6);
      const lit = (r * 3 + c * 5 + seed) % 3 !== 0;
      out.push(
        <rect key={r + "-" + c} x={x + gw * c + (gw - ww) / 2} y={y + gh * r + (gh - wh) / 2}
          width={ww} height={wh} rx="2" fill={lit ? C.light : C.glass} />
      );
    }
  }
  return <g>{out}</g>;
}

type HouseProps = { x: number; base: number; w: number; h: number; roof?: number; seed?: number; wall?: string; door?: boolean };

function House({ x, base, w, h, roof = 46, seed = 0, wall = C.wall, door = true }: HouseProps) {
  const y = base - h;
  return (
    <g>
      <polygon points={`${x - 12},${y} ${x + w / 2},${y - roof} ${x + w + 12},${y}`} fill={C.roof} />
      <rect x={x} y={y} width={w} height={h} fill={wall} />
      <rect x={x} y={y} width={w} height="6" fill={C.wallShade} />
      <Windows x={x} y={y + 10} w={w} h={door ? h - 56 : h - 16} seed={seed} />
      {door && <rect x={x + w / 2 - 12} y={base - 42} width="24" height="42" rx="2" fill={C.green} />}
    </g>
  );
}

function Silhouette({ x, base, w, h, roof = 26 }: { x: number; base: number; w: number; h: number; roof?: number }) {
  const y = base - h;
  return (
    <g fill={C.far}>
      <polygon points={`${x - 6},${y} ${x + w / 2},${y - roof} ${x + w + 6},${y}`} />
      <rect x={x} y={y} width={w} height={h} />
    </g>
  );
}

function Tree({ x, base, s = 1 }: { x: number; base: number; s?: number }) {
  return (
    <g>
      <rect x={x - 3 * s} y={base - 46 * s} width={6 * s} height={46 * s} fill={C.near} />
      <circle cx={x} cy={base - 62 * s} r={30 * s} fill={C.mid} />
      <circle cx={x + 14 * s} cy={base - 48 * s} r={20 * s} fill={C.far} />
    </g>
  );
}

function Backdrop({ id }: { id: string }) {
  const stars: [number, number][] = [[70, 60], [210, 110], [330, 40], [520, 80], [640, 36], [740, 130], [440, 150]];
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0B2343" />
          <stop offset="0.7" stopColor="#24588C" />
          <stop offset="1" stopColor="#5E93BF" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill={`url(#${id})`} />
      {stars.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={i % 2 ? 1.6 : 2.2} fill="#fff" opacity="0.55" />
      ))}
      <Silhouette x={-10} base={420} w={110} h={70} />
      <Silhouette x={130} base={420} w={90} h={95} />
      <Silhouette x={250} base={420} w={130} h={60} />
      <Silhouette x={410} base={420} w={100} h={100} />
      <Silhouette x={540} base={420} w={120} h={72} />
      <Silhouette x={690} base={420} w={120} h={90} />
    </g>
  );
}

function Ground() {
  return (
    <g>
      <rect y="420" width="800" height="80" fill={C.ground} />
      <rect y="420" width="800" height="5" fill={C.near} />
    </g>
  );
}

const SCENES: Record<SceneVariant, () => ReactElement> = {
  hero: () => (
    <g>
      <path d="M -30 400 Q 260 70 830 96" fill="none" stroke={C.green} strokeWidth="12" strokeLinecap="round" />
      <Tree x={60} base={420} s={1.2} />
      <House x={96} base={420} w={170} h={140} seed={1} />
      <Tree x={300} base={420} />
      <House x={330} base={420} w={230} h={205} roof={70} seed={2} />
      <House x={604} base={420} w={160} h={120} seed={4} wall="#D6E0EC" />
      <Tree x={780} base={420} s={1.1} />
    </g>
  ),
  rental: () => (
    <g>
      <path d="M -30 330 Q 300 120 830 150" fill="none" stroke={C.green} strokeWidth="8" strokeLinecap="round" opacity="0.9" />
      <Tree x={120} base={420} s={1.3} />
      <House x={250} base={420} w={300} h={200} roof={72} seed={2} />
      <rect x="622" y="340" width="6" height="80" fill={C.wallShade} />
      <rect x="590" y="322" width="70" height="40" rx="3" fill={C.green} />
      <rect x="600" y="334" width="50" height="5" fill="#fff" />
      <rect x="606" y="345" width="38" height="5" fill="#fff" />
      <Tree x={720} base={420} />
    </g>
  ),
  flip: () => (
    <g>
      <House x={230} base={420} w={320} h={170} roof={60} seed={5} wall={C.wallShade} />
      <rect x="390" y="250" width="160" height="170" fill={C.wall} opacity="0.92" />
      <Windows x={390} y={260} w={160} h={114} seed={3} />
      <g stroke={C.green} strokeWidth="6" strokeLinecap="round">
        <line x1="610" y1="420" x2="560" y2="230" />
        <line x1="650" y1="420" x2="600" y2="230" />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1={603 - i * 9.5} y1={392 - i * 36} x2={643 - i * 9.5} y2={392 - i * 36} />
        ))}
      </g>
      <polygon points="70,372 200,372 186,420 84,420" fill={C.far} />
      <rect x="66" y="364" width="138" height="10" fill={C.mid} />
      <Tree x={720} base={420} s={0.9} />
    </g>
  ),
  bridge: () => (
    <g>
      <House x={70} base={420} w={190} h={130} seed={1} wall={C.wallShade} />
      <House x={540} base={420} w={200} h={180} roof={60} seed={2} />
      <path d="M 165 230 Q 400 20 640 170" fill="none" stroke={C.green} strokeWidth="10" strokeLinecap="round" />
      <circle cx="165" cy="230" r="11" fill={C.green} />
      <circle cx="640" cy="170" r="11" fill={C.green} />
      <Tree x={400} base={420} s={1.1} />
    </g>
  ),
  construction: () => (
    <g>
      <rect x="170" y="408" width="400" height="12" fill={C.wallShade} />
      <g stroke={C.wall} strokeWidth="6" strokeLinecap="square">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <line key={i} x1={190 + i * 45} y1="408" x2={190 + i * 45} y2="250" />
        ))}
        <line x1="184" y1="250" x2="556" y2="250" />
        <line x1="184" y1="330" x2="556" y2="330" />
        <line x1="172" y1="250" x2="370" y2="170" />
        <line x1="568" y1="250" x2="370" y2="170" />
        <line x1="370" y1="170" x2="370" y2="250" />
        <line x1="280" y1="206" x2="280" y2="250" />
        <line x1="460" y1="206" x2="460" y2="250" />
      </g>
      <g stroke={C.green} strokeWidth="8" strokeLinecap="round">
        <line x1="670" y1="420" x2="670" y2="90" />
        <line x1="470" y1="110" x2="740" y2="110" />
        <line x1="670" y1="90" x2="520" y2="110" strokeWidth="3" />
        <line x1="670" y1="90" x2="730" y2="110" strokeWidth="3" />
      </g>
      <line x1="500" y1="110" x2="500" y2="190" stroke="#fff" strokeWidth="2" />
      <rect x="486" y="190" width="28" height="20" rx="2" fill={C.green} />
      <rect x="722" y="110" width="26" height="34" fill={C.far} />
    </g>
  ),
};

export function Scene({ variant = "hero" }: { variant?: SceneVariant }) {
  const Draw = SCENES[variant];
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" role="img"
      aria-label="Illustration of investment property">
      <Backdrop id={"sky-" + variant} />
      <Ground />
      <Draw />
    </svg>
  );
}

export function Photo({ variant, src, alt, className = "" }: { variant: SceneVariant; src?: string; alt?: string; className?: string }) {
  return (
    <div className={"photo " + className}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {src ? <img src={src} alt={alt || ""} /> : <Scene variant={variant} />}
    </div>
  );
}
