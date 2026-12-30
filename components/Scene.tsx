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

function CalendarPage({ x, y, done = false }: { x: number; y: number; done?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="120" height="120" rx="10" fill={C.wall} />
      <path d="M0 32V10A10 10 0 0110 0H110A10 10 0 01120 10V32Z" fill={done ? C.green : C.roof} />
      <rect x="28" y="-9" width="8" height="20" rx="4" fill={C.wallShade} />
      <rect x="84" y="-9" width="8" height="20" rx="4" fill={C.wallShade} />
      {done ? (
        <path d="M34 76L53 95L88 56" fill="none" stroke={C.green} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <g>
          {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (
            <rect key={r + "-" + c} x={16 + c * 24} y={44 + r * 24} width="16" height="16" rx="3" fill={r === 2 && c === 3 ? C.light : C.wallShade} />
          )))}
        </g>
      )}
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
  // One house, half worn and half renovated.
  flip: () => (
    <g>
      {/* Worn side */}
      <rect x="230" y="250" width="160" height="170" fill="#8397B0" />
      <polygon points="214,250 390,176 390,250" fill="#22364F" />
      <g fill={C.far}>
        <rect x="296" y="222" width="26" height="8" rx="1" />
        <rect x="340" y="206" width="26" height="8" rx="1" />
        <rect x="350" y="230" width="26" height="8" rx="1" />
      </g>
      {[262, 326].map((x) => (
        <g key={x}>
          <rect x={x} y="290" width="38" height="46" rx="2" fill={C.near} />
          <g stroke="#B08A5B" strokeWidth="8" strokeLinecap="round">
            <line x1={x - 3} y1="300" x2={x + 41} y2="310" />
            <line x1={x - 3} y1="326" x2={x + 41} y2="318" />
          </g>
        </g>
      ))}
      <path d="M244 420l8 -22l-7 -12l10 -20M372 250l-7 16l8 10" fill="none" stroke="#5B708C" strokeWidth="3" strokeLinejoin="round" />
      {/* Renovated side */}
      <rect x="390" y="250" width="160" height="170" fill="#fff" />
      <polygon points="390,176 566,250 390,250" fill={C.roof} />
      <rect x="390" y="250" width="160" height="7" fill={C.wallShade} />
      <g fill={C.light} stroke={C.wallShade} strokeWidth="4">
        <rect x="484" y="290" width="38" height="46" rx="2" />
        <rect x="418" y="290" width="38" height="46" rx="2" />
      </g>
      <g stroke={C.wallShade} strokeWidth="3">
        <path d="M503 290v46M484 313h38M437 290v46M418 313h38" />
      </g>
      <rect x="480" y="356" width="38" height="64" rx="3" fill={C.green} />
      <circle cx="510" cy="390" r="3" fill="#fff" />
      <rect x="386" y="176" width="8" height="244" fill={C.green} />
      {/* Ladder against the worn side */}
      <g stroke={C.green} strokeWidth="6" strokeLinecap="round">
        <line x1="150" y1="418" x2="208" y2="228" />
        <line x1="188" y1="418" x2="246" y2="228" />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1={159.2 + i * 10.4} y1={388 - i * 34} x2={197.2 + i * 10.4} y2={388 - i * 34} />
        ))}
      </g>
      <Tree x={640} base={420} s={1.1} />
    </g>
  ),
  // One property, two dates: the old loan coming due, and the later sale or refinance.
  bridge: () => (
    <g>
      <House x={300} base={420} w={200} h={150} roof={56} seed={2} />
      <Tree x={560} base={420} s={0.9} />
      <path d="M 150 190 Q 400 40 650 190" fill="none" stroke={C.green} strokeWidth="10" strokeLinecap="round" strokeDasharray="2 24" />
      <CalendarPage x={90} y={190} />
      <CalendarPage x={590} y={190} done />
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
