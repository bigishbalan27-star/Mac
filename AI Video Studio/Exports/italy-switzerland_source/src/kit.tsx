// Papercut illustration kit: palette, seeded random, cut-paper primitives, a small family cast.
// Every shape is flat colour with a soft paper shadow, so scenes read like layered cut paper.
import React from 'react';
import {Easing, interpolate, staticFile} from 'remotion';

export const P = {
  cream: '#F1E7D2', paper: '#EADFC6', ink: '#2B2A28', mute: '#8B8272',
  sky1: '#CFE3E8', sky2: '#E9EEDD', skyWarm: '#F6D9B0', skyDusk: '#F2B48C', skyDeep: '#7FA7C2',
  cloud: '#FBF8EF', cloudShade: '#E4E7E3',
  grass: '#86A95A', grass2: '#6B9150', grass3: '#4E7A46', olive: '#9AA35A',
  stone: '#C9BEA6', stone2: '#AFA38B', stoneDark: '#8E8470',
  brick: '#B65A3C', brick2: '#9A4A32', terracotta: '#D2784F', ochre: '#E0B25F', pink: '#E3A28F', salmon: '#EBB59A', sand: '#EAD7A9',
  marble: '#F4EFE3', marble2: '#DCD3BF',
  water: '#7FB3C4', water2: '#5E9AB0', waterDeep: '#477F99', lake: '#6FA6BD',
  rock: '#9AA3A6', rock2: '#7C878C', snow: '#F7F9F8', snowShade: '#D5E0E5',
  red: '#CC3B2C', teal: '#4F9AA6', mustard: '#E3A93B', navy: '#34506B', plum: '#7A4E6B', coat: '#D96E55',
  skin: '#E2AE8B', skin2: '#C98C68', hair: '#2A2220', hair2: '#6A4630',
};

export const mulberry = (seed: number) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

export const clamp01 = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ease = Easing.bezier(0.22, 1, 0.36, 1);
export const easeIO = Easing.bezier(0.45, 0, 0.55, 1);
export const rise = (t: number, a: number, b: number, from = 0, to = 1) => interpolate(t, [a, b], [from, to], {...clamp01, easing: ease});
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export const SERIF = 'TripSerif';
export const SANS = 'TripSans';

/** shared SVG defs: paper shadow filters at 3 depths and sky gradients */
export const Defs: React.FC = () => (
  <defs>
    <filter id="sh1" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#3a2e1c" floodOpacity="0.28" /></filter>
    <filter id="sh2" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="9" stdDeviation="7" floodColor="#3a2e1c" floodOpacity="0.30" /></filter>
    <filter id="sh3" x="-15%" y="-15%" width="130%" height="135%"><feDropShadow dx="0" dy="16" stdDeviation="12" floodColor="#3a2e1c" floodOpacity="0.34" /></filter>
    <linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#BBD8E3" /><stop offset="1" stopColor="#EAF0DF" /></linearGradient>
    <linearGradient id="gWarm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9FC3D6" /><stop offset=".55" stopColor="#F6D9B0" /><stop offset="1" stopColor="#F2B48C" /></linearGradient>
    <linearGradient id="gDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5C7FA6" /><stop offset=".5" stopColor="#E9A98A" /><stop offset="1" stopColor="#F6D39A" /></linearGradient>
    <linearGradient id="gWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8EC0CE" /><stop offset="1" stopColor="#4F8BA6" /></linearGradient>
    <linearGradient id="gFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#EAF0DF" stopOpacity="0" /><stop offset="1" stopColor="#EAF0DF" stopOpacity="0.85" /></linearGradient>
  </defs>
);

/** A camera layer: translate by parallax depth, scale about centre */
export const Layer: React.FC<{p: number; depth: number; dx?: number; dy?: number; zoom?: number; shadow?: 1 | 2 | 3 | 0; children: React.ReactNode; y0?: number}> = ({p, depth, dx = 80, dy = 0, zoom = 0.06, shadow = 0, children, y0 = 960}) => {
  const x = (p - 0.5) * dx * depth * 2;
  const y = (p - 0.5) * dy * depth * 2;
  const s = 1 + zoom * p * depth;
  return (
    <g transform={`translate(${x} ${y}) translate(540 ${y0}) scale(${s}) translate(-540 -${y0})`} filter={shadow ? `url(#sh${shadow})` : undefined}>
      {children}
    </g>
  );
};

/* ------------------------------ sky & weather ------------------------------ */
export const Cloud: React.FC<{x: number; y: number; s?: number; c?: string; sh?: string}> = ({x, y, s = 1, c = P.cloud, sh = P.cloudShade}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g fill={sh} transform="translate(6 12)"><circle cx="0" cy="0" r="46" /><circle cx="62" cy="-26" r="64" /><circle cx="140" cy="-6" r="52" /><circle cx="196" cy="14" r="36" /><rect x="-46" y="0" width="282" height="50" rx="25" /></g>
    <g fill={c}><circle cx="0" cy="0" r="46" /><circle cx="62" cy="-26" r="64" /><circle cx="140" cy="-6" r="52" /><circle cx="196" cy="14" r="36" /><rect x="-46" y="0" width="282" height="50" rx="25" /></g>
  </g>
);

export const Sun: React.FC<{x: number; y: number; r?: number; c?: string}> = ({x, y, r = 90, c = '#FBE3A0'}) => (
  <g><circle cx={x} cy={y} r={r * 1.7} fill={c} opacity=".22" /><circle cx={x} cy={y} r={r * 1.3} fill={c} opacity=".35" /><circle cx={x} cy={y} r={r} fill={c} /></g>
);

export const Birds: React.FC<{x: number; y: number; t: number; n?: number; c?: string}> = ({x, y, t, n = 5, c = '#4a4a44'}) => {
  const r = mulberry(11);
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const bx = x + i * 60 + r() * 40 + t * 30;
        const by = y + Math.sin(i * 2 + t * 1.2) * 14 + r() * 40;
        const f = Math.sin(t * 7 + i) * 6;
        return <path key={i} d={`M${bx - 16} ${by - f} Q${bx - 6} ${by - 10} ${bx} ${by} Q${bx + 6} ${by - 10} ${bx + 16} ${by - f}`} stroke={c} strokeWidth="3.2" fill="none" strokeLinecap="round" />;
      })}
    </g>
  );
};

/* ------------------------------ landforms ------------------------------ */
/** Alpine peak: triangle with shaded right face and a jagged snow cap */
export const Peak: React.FC<{x: number; base: number; h: number; w: number; c?: string; shade?: string; snow?: number; snowC?: string}> = ({x, base, h, w, c = P.rock, shade = P.rock2, snow = 0.38, snowC = P.snow}) => {
  const top = base - h;
  const sy = top + h * snow;
  const lw = (w * (sy - top)) / h;
  const cap = `M${x} ${top} L${x + lw} ${sy} L${x + lw * 0.62} ${sy - h * 0.045} L${x + lw * 0.3} ${sy + h * 0.03} L${x} ${sy - h * 0.035} L${x - lw * 0.32} ${sy + h * 0.04} L${x - lw * 0.62} ${sy - h * 0.04} L${x - lw} ${sy} Z`;
  return (
    <g>
      <path d={`M${x - w} ${base} L${x} ${top} L${x + w} ${base} Z`} fill={c} />
      <path d={`M${x} ${top} L${x + w} ${base} L${x + w * 0.25} ${base} L${x + w * 0.1} ${base - h * 0.45} Z`} fill={shade} opacity=".85" />
      {snow > 0 && <path d={cap} fill={snowC} />}
      {snow > 0 && <path d={`M${x} ${top} L${x + lw} ${sy} L${x + lw * 0.62} ${sy - h * 0.045} L${x + lw * 0.3} ${sy + h * 0.03} L${x + lw * 0.12} ${sy - h * 0.03} Z`} fill={P.snowShade} opacity=".8" />}
    </g>
  );
};

/** rolling hill band: smooth path across the frame */
export const Hill: React.FC<{y: number; amp?: number; c: string; seed?: number; x0?: number; x1?: number; bottom?: number; period?: number; phase?: number}> = ({y, amp = 60, c, seed = 1, x0 = -200, x1 = 1280, bottom = 2000, period = 520, phase = 0}) => {
  const r = mulberry(seed);
  let d = `M${x0} ${bottom} L${x0} ${y}`;
  const ps = r() * 6;
  for (let x = x0; x <= x1; x += 40) d += ` L${x} ${y + Math.sin(((x + phase) / period) * Math.PI * 2 + ps) * amp + Math.sin((x + phase) / (period * 0.43) + ps) * amp * 0.35}`;
  d += ` L${x1} ${bottom} Z`;
  return <path d={d} fill={c} />;
};

export const Pine: React.FC<{x: number; y: number; s?: number; c?: string; c2?: string}> = ({x, y, s = 1, c = P.grass3, c2 = '#3E6A3F'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-6" y="-10" width="12" height="36" fill="#6B4A32" />
    <path d="M0 -150 L44 -62 L18 -62 L58 14 L-58 14 L-18 -62 L-44 -62 Z" fill={c} />
    <path d="M0 -150 L44 -62 L18 -62 L58 14 L10 14 Z" fill={c2} opacity=".7" />
  </g>
);
export const Cypress: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-4" y="-10" width="8" height="26" fill="#6B4A32" />
    <path d="M0 -210 C34 -150 32 -40 0 0 C-32 -40 -34 -150 0 -210Z" fill="#3F6B45" />
    <path d="M0 -210 C34 -150 32 -40 0 0 C14 -60 14 -150 0 -210Z" fill="#2F5638" opacity=".75" />
  </g>
);
export const RoundTree: React.FC<{x: number; y: number; s?: number; c?: string; c2?: string}> = ({x, y, s = 1, c = P.grass, c2 = P.grass2}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-7" y="-60" width="14" height="76" fill="#6B4A32" />
    <circle cx="0" cy="-110" r="62" fill={c2} /><circle cx="-18" cy="-122" r="50" fill={c} /><circle cx="26" cy="-100" r="40" fill={c} opacity=".9" />
  </g>
);
export const Palm: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 C6 -80 -4 -150 8 -220" stroke="#7A5A3A" strokeWidth="14" fill="none" strokeLinecap="round" />
    {[-70, -35, 0, 35, 70, 110, -110].map((a, i) => (
      <path key={i} d={`M8 -220 Q${8 + Math.cos(((a - 90) * Math.PI) / 180) * 70} ${-220 + Math.sin(((a - 90) * Math.PI) / 180) * 70 - 24} ${8 + Math.cos(((a - 90) * Math.PI) / 180) * 120} ${-220 + Math.sin(((a - 90) * Math.PI) / 180) * 120 + 30}`} stroke={i % 2 ? '#4E8A4A' : '#5E9E52'} strokeWidth="16" fill="none" strokeLinecap="round" />
    ))}
  </g>
);

/* ------------------------------ buildings ------------------------------ */
export const Windows: React.FC<{x: number; y: number; w: number; h: number; cols: number; rows: number; arch?: boolean; shutter?: string; glass?: string; ww?: number; wh?: number}> = ({x, y, w, h, cols, rows, arch = false, shutter, glass = '#52606A', ww = 22, wh = 34}) => {
  const out: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const cx = x + (w / cols) * (c + 0.5);
      const cy = y + (h / rows) * (r + 0.5);
      out.push(
        <g key={`${r}-${c}`}>
          {shutter && <><rect x={cx - ww / 2 - 9} y={cy - wh / 2} width="8" height={wh} fill={shutter} /><rect x={cx + ww / 2 + 1} y={cy - wh / 2} width="8" height={wh} fill={shutter} /></>}
          {arch ? <path d={`M${cx - ww / 2} ${cy + wh / 2} V${cy - wh / 6} A${ww / 2} ${ww / 2} 0 0 1 ${cx + ww / 2} ${cy - wh / 6} V${cy + wh / 2} Z`} fill={glass} /> : <rect x={cx - ww / 2} y={cy - wh / 2} width={ww} height={wh} fill={glass} />}
          <rect x={cx - ww / 2 - 3} y={cy + wh / 2} width={ww + 6} height="5" fill="#00000022" />
        </g>,
      );
    }
  return <>{out}</>;
};

export const House: React.FC<{x: number; y: number; w: number; h: number; c: string; roof?: string; cols?: number; rows?: number; shutter?: string; gable?: boolean; arch?: boolean}> = ({x, y, w, h, c, roof = P.brick2, cols = 3, rows = 3, shutter, gable = false, arch = false}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={c} />
    <rect x={x + w * 0.78} y={y} width={w * 0.22} height={h} fill="#00000014" />
    {gable ? <path d={`M${x - 8} ${y} L${x + w / 2} ${y - w * 0.3} L${x + w + 8} ${y} Z`} fill={roof} /> : <path d={`M${x - 10} ${y} L${x + 14} ${y - 26} L${x + w - 14} ${y - 26} L${x + w + 10} ${y} Z`} fill={roof} />}
    <Windows x={x + 8} y={y + 14} w={w - 16} h={h - 40} cols={cols} rows={rows} shutter={shutter} arch={arch} />
  </g>
);

/** Milan Duomo: marble gothic facade with a forest of pinnacles */
export const Duomo: React.FC<{x: number; base: number; s?: number}> = ({x, base, s = 1}) => {
  const spires: number[] = [-300, -230, -160, -90, -30, 30, 90, 160, 230, 300];
  return (
    <g transform={`translate(${x} ${base}) scale(${s})`}>
      <path d="M-330 0 V-300 L-210 -380 L-110 -340 L0 -470 L110 -340 L210 -380 L330 -300 V0 Z" fill={P.marble} />
      <path d="M0 -470 L110 -340 L210 -380 L330 -300 V0 H0 Z" fill={P.marble2} opacity=".55" />
      {spires.map((sx, i) => {
        const hgt = 220 + (i % 3) * 60 + (1 - Math.abs(sx) / 330) * 120;
        const topY = -300 - hgt * 0.7;
        return (
          <g key={i}>
            <path d={`M${sx - 14} -300 L${sx} ${topY} L${sx + 14} -300 Z`} fill={i % 2 ? P.marble : '#FFFDF6'} />
            <rect x={sx - 14} y="-300" width="28" height="300" fill={i % 2 ? P.marble2 : P.marble} opacity=".7" />
          </g>
        );
      })}
      <path d="M-26 -470 L0 -700 L26 -470 Z" fill="#FFFDF6" /><circle cx="0" cy="-712" r="12" fill={P.ochre} />
      {[-240, -120, 0, 120, 240].map((wx, i) => (
        <path key={i} d={`M${wx - 24} 0 V-130 Q${wx} -190 ${wx + 24} -130 V0 Z`} fill="#6B6A66" />
      ))}
      {[-200, -80, 80, 200].map((wx, i) => <path key={i} d={`M${wx - 16} -220 V-290 Q${wx} -320 ${wx + 16} -290 V-220 Z`} fill="#8B8A84" />)}
    </g>
  );
};

/* ------------------------------ water, boats ------------------------------ */
export const Ripples: React.FC<{y0: number; y1: number; t: number; c?: string; n?: number; x0?: number; x1?: number}> = ({y0, y1, t, c = '#ffffff', n = 14, x0 = -40, x1 = 1120}) => {
  const r = mulberry(5);
  return (
    <g opacity=".5" stroke={c} strokeWidth="4" fill="none" strokeLinecap="round">
      {Array.from({length: n}).map((_, i) => {
        const yy = y0 + ((y1 - y0) * (i + 0.5)) / n;
        const xx = x0 + r() * (x1 - x0) + Math.sin(t * 0.8 + i) * 20;
        const len = 60 + r() * 120;
        return <path key={i} d={`M${xx} ${yy} q${len / 4} -8 ${len / 2} 0 t${len / 2} 0`} />;
      })}
    </g>
  );
};

export const Gondola: React.FC<{x: number; y: number; s?: number; flip?: boolean}> = ({x, y, s = 1, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-170 -30 C-150 -10 -100 24 0 24 C100 24 150 -10 190 -60 C150 -44 130 -30 100 -26 L-130 -26 Z" fill="#26262A" />
    <path d="M-170 -30 L-130 -26 L100 -26 L190 -60" stroke="#E0B25F" strokeWidth="6" fill="none" />
    <rect x="-40" y="-78" width="90" height="50" rx="14" fill="#8C2F36" />
    <rect x="-210" y="-96" width="8" height="140" fill="#5A4030" transform="rotate(14 -206 -30)" />
  </g>
);

export const Vaporetto: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-330 -20 H300 L350 -70 H-330 Z" fill="#2E5C7A" />
    <rect x="-320" y="-150" width="520" height="84" fill="#F2EEE2" />
    <rect x="-320" y="-170" width="540" height="22" rx="8" fill="#D9D2BE" />
    <rect x="-300" y="-136" width="80" height="48" fill="#6A8FA3" /><rect x="-200" y="-136" width="80" height="48" fill="#6A8FA3" /><rect x="-100" y="-136" width="80" height="48" fill="#6A8FA3" />
    <rect x="200" y="-70" width="120" height="6" fill="#2E5C7A" />
    <rect x="-330" y="-30" width="650" height="14" fill="#F2EEE2" opacity=".9" />
  </g>
);

export const Ferry: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-300 -10 L260 -10 L330 -60 H-300 Z" fill="#F1EDE2" />
    <rect x="-300" y="-30" width="590" height="14" fill="#C8472F" />
    <rect x="-270" y="-140" width="400" height="86" fill="#F7F4EB" />
    <rect x="-250" y="-124" width="60" height="42" fill="#79A3B6" /><rect x="-170" y="-124" width="60" height="42" fill="#79A3B6" /><rect x="-90" y="-124" width="60" height="42" fill="#79A3B6" /><rect x="-10" y="-124" width="60" height="42" fill="#79A3B6" />
    <rect x="-220" y="-168" width="260" height="32" fill="#E6E0CF" />
    <rect x="-100" y="-230" width="34" height="62" fill="#C8472F" /><rect x="-104" y="-238" width="42" height="12" fill="#2B2A28" />
  </g>
);

/* ------------------------------ trains ------------------------------ */
export const Train: React.FC<{x: number; y: number; s?: number; c1?: string; c2?: string; n?: number; flip?: boolean}> = ({x, y, s = 1, c1 = '#F4F1E8', c2 = '#C8312B', n = 3, flip}) => {
  const len = 420;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {Array.from({length: n}).map((_, i) => {
        const ox = -i * (len + 10);
        const front = i === 0;
        return (
          <g key={i} transform={`translate(${ox} 0)`}>
            <path d={front ? `M-${len} 0 V-110 Q-${len} -150 -${len - 40} -150 H-60 Q40 -150 100 -92 L120 -50 Q130 -10 100 0 Z` : `M-${len} 0 V-150 H0 V0 Z`} fill={c1} />
            <rect x={-len} y="-60" width={len + (front ? 100 : 0)} height="22" fill={c2} />
            {Array.from({length: 6}).map((_, k) => <rect key={k} x={-len + 30 + k * 62} y="-128" width="42" height="42" rx="6" fill="#4F6677" />)}
            {front && <path d="M30 -134 Q90 -112 100 -80 L40 -80 Z" fill="#4F6677" />}
            <rect x={-len} y="0" width={len + (front ? 100 : 0)} height="14" fill="#6E6A60" />
            <circle cx={-len + 70} cy="20" r="18" fill="#3B3935" /><circle cx={-70} cy="20" r="18" fill="#3B3935" />
          </g>
        );
      })}
    </g>
  );
};

export const Cabin: React.FC<{x: number; y: number; s?: number; sway?: number}> = ({x, y, s = 1, sway = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${sway}) scale(${s})`}>
    <rect x="-5" y="-110" width="10" height="110" fill="#444" />
    <rect x="-90" y="-8" width="180" height="120" rx="22" fill={P.red} />
    <rect x="-90" y="-8" width="180" height="26" rx="10" fill="#A62D22" />
    <rect x="-72" y="28" width="144" height="56" rx="10" fill="#CFE7F0" />
    <rect x="-3" y="28" width="6" height="56" fill={P.red} />
    <circle cx="-40" cy="58" r="12" fill={P.skin} /><circle cx="14" cy="60" r="10" fill={P.skin2} /><circle cx="46" cy="62" r="8" fill={P.skin} />
    <path d="M-52 112 H52 L36 126 H-36 Z" fill="#8E261C" />
  </g>
);

/* ------------------------------ cast ------------------------------ */
const Head: React.FC<{x: number; y: number; r: number; hair: string; hat?: string; long?: boolean; dir: 1 | -1}> = ({x, y, r, hair, hat, long, dir}) => (
  <g>
    {long && <path d={`M${x - dir * r * 0.9} ${y - r * 0.2} q${-dir * r * 0.6} ${r * 1.9} ${dir * r * 0.5} ${r * 2.2} q${dir * r * 0.5} ${-r * 0.8} ${dir * r * 0.4} ${-r * 2}Z`} fill={hair} />}
    <circle cx={x} cy={y} r={r} fill={P.skin} />
    <path d={`M${x - r} ${y - r * 0.1} A${r} ${r} 0 0 1 ${x + r} ${y - r * 0.1} Q${x} ${y - r * 0.9} ${x - r} ${y - r * 0.1}Z`} fill={hair} />
    <circle cx={x + dir * r * 0.42} cy={y + r * 0.05} r={r * 0.09} fill="#2a1f1a" />
    <path d={`M${x + dir * r * 0.95} ${y + r * 0.1} l${dir * r * 0.14} ${r * 0.22} h${-dir * r * 0.14}`} fill={P.skin2} />
    <circle cx={x + dir * r * 0.3} cy={y + r * 0.4} r={r * 0.14} fill="#E58D7A" opacity=".55" />
    {hat && <path d={`M${x - r * 1.05} ${y - r * 0.2} Q${x} ${y - r * 1.7} ${x + r * 1.05} ${y - r * 0.2} Z`} fill={hat} />}
    {hat && <circle cx={x} cy={y - r * 1.38} r={r * 0.2} fill={hat} />}
  </g>
);

/** Dad (teal jacket, backpack), mum (coral coat, long dark hair), kid (mustard jacket, little red hat). Walk cycle driven by `w`. */
export const Person: React.FC<{kind: 'dad' | 'mum' | 'kid'; x: number; y: number; s?: number; w?: number; dir?: 1 | -1; still?: boolean}> = ({kind, x, y, s = 1, w = 0, dir = 1, still = false}) => {
  const swing = still ? 0 : Math.sin(w * 6.2) * 16;
  const bob = still ? 0 : Math.abs(Math.sin(w * 6.2)) * -5;
  const cfg = {
    dad: {tors: P.teal, leg: '#3C4A5C', h: 1, hair: P.hair, hat: undefined as string | undefined, long: false, shoes: '#2d2a28'},
    mum: {tors: P.coat, leg: '#4B3B3B', h: 0.94, hair: P.hair, hat: undefined as string | undefined, long: true, shoes: '#3a2c28'},
    kid: {tors: P.mustard, leg: '#4A5A78', h: 0.5, hair: P.hair2, hat: P.red as string | undefined, long: false, shoes: '#c24a3a'},
  }[kind];
  const k = cfg.h;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
      <ellipse cx="0" cy="4" rx={46 * k} ry="9" fill="#3a2e1c" opacity=".22" />
      <g transform={`translate(0 ${bob}) scale(${k})`}>
        <rect x={-14 - swing * 0.9} y="-120" width="22" height="116" rx="10" fill={cfg.leg} transform={`rotate(${swing * -0.5} 0 -120)`} />
        <rect x={-4 + swing * 0.9} y="-120" width="22" height="116" rx="10" fill={cfg.leg} opacity=".92" transform={`rotate(${swing * 0.5} 0 -120)`} />
        <ellipse cx={-2 - swing} cy="-4" rx="20" ry="9" fill={cfg.shoes} />
        <ellipse cx={8 + swing} cy="-4" rx="20" ry="9" fill={cfg.shoes} />
        {kind === 'dad' && <rect x="-46" y="-290" width="34" height="108" rx="12" fill="#B9774A" />}
        {kind === 'mum' ? (
          <>
            <path d="M-30 -172 Q-34 -92 -42 -60 H42 Q34 -92 30 -172Z" fill={cfg.tors} />
            <rect x="-30" y="-300" width="60" height="142" rx="24" fill={cfg.tors} />
          </>
        ) : (
          <rect x="-30" y="-300" width="60" height="190" rx="24" fill={cfg.tors} />
        )}
        <rect x="-4" y="-282" width="20" height="104" rx="10" fill={cfg.tors} opacity=".85" transform={`rotate(${-swing * 0.55} 0 -282)`} />
        {kind === 'dad' && <rect x="-30" y="-232" width="60" height="22" fill="#00000018" />}
        {kind === 'kid' && <rect x="-30" y="-232" width="60" height="22" fill={P.red} />}
        <Head x={2} y={-338} r={34} hair={cfg.hair} hat={cfg.hat} long={cfg.long} dir={1} />
      </g>
    </g>
  );
};

export const Stroller: React.FC<{x: number; y: number; s?: number; w?: number}> = ({x, y, s = 1, w = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx="10" cy="4" rx="80" ry="9" fill="#3a2e1c" opacity=".22" />
    <circle cx="-44" cy="-24" r="24" fill="#3b3935" /><circle cx="-44" cy="-24" r="9" fill="#bbb" transform={`rotate(${w * 90} -44 -24)`} />
    <circle cx="64" cy="-18" r="18" fill="#3b3935" /><circle cx="64" cy="-18" r="7" fill="#bbb" />
    <path d="M-60 -60 H70 L60 -116 H-52 Z" fill={P.navy} />
    <path d="M-58 -116 Q10 -214 80 -116 Z" fill={P.mustard} />
    <circle cx="14" cy="-110" r="26" fill={P.skin} /><path d="M-12 -112 A26 26 0 0 1 40 -112 Q14 -140 -12 -112Z" fill={P.hair2} />
    <circle cx="26" cy="-108" r="3" fill="#2a1f1a" />
    <path d="M-60 -60 L-86 -190 L-70 -190" stroke="#3b3935" strokeWidth="9" fill="none" strokeLinecap="round" />
  </g>
);

export const Suitcase: React.FC<{x: number; y: number; c?: string; s?: number}> = ({x, y, c = P.navy, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-34" y="-110" width="68" height="104" rx="10" fill={c} /><rect x="-26" y="-148" width="52" height="40" rx="8" fill="none" stroke="#3b3935" strokeWidth="7" />
    <rect x="-34" y="-70" width="68" height="8" fill="#ffffff33" /><circle cx="-22" cy="0" r="7" fill="#222" /><circle cx="22" cy="0" r="7" fill="#222" />
  </g>
);

/** gelato cone */
export const Gelato: React.FC<{x: number; y: number; s?: number; c1?: string; c2?: string}> = ({x, y, s = 1, c1 = '#F1B6C3', c2 = '#F4E3A8'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-70 0 L70 0 L0 260 Z" fill="#D8A15E" />
    {[...Array(7)].map((_, i) => <path key={i} d={`M${-60 + i * 20} 6 L${-30 + i * 10} 130`} stroke="#B67F3F" strokeWidth="5" opacity=".55" />)}
    <circle cx="0" cy="-30" r="84" fill={c2} /><circle cx="-8" cy="-130" r="76" fill={c1} />
    <circle cx="-36" cy="-148" r="9" fill="#ffffff" opacity=".45" /><circle cx="22" cy="-100" r="5" fill="#7A4B3A" /><circle cx="-26" cy="-80" r="5" fill="#7A4B3A" /><circle cx="36" cy="-134" r="5" fill="#7A4B3A" />
  </g>
);

/** Soft paper grain over the whole frame (pre-made by ffmpeg into public/grain.png) */
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.16}) => (
  <image href={staticFile('grain.png')} x="0" y="0" width="1080" height="1920" opacity={opacity} style={{mixBlendMode: 'multiply'}} />
);
