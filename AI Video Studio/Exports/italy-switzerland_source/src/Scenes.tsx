// 19 papercut scenes for the Italy + Switzerland family trip. Each gets p (0..1 through the scene),
// t (seconds into the scene) and g (global seconds). 1080x1920 SVG, shared <Defs/> lives in Trip.tsx.
import React from 'react';
import {
  Birds, Cabin, Cloud, Cypress, Defs, Duomo, Ferry, Gelato, Gondola, Hill, House, Layer, Palm, Peak, Person, Pine, Ripples, RoundTree, Stroller, Suitcase, Sun, Train,
  Vaporetto, P, SERIF, SANS, mulberry, lerp, rise, easeIO,
} from './kit';

export type SceneProps = {p: number; t: number; g: number};
const W = 1080, H = 1920;
const Sky: React.FC<{fill?: string}> = ({fill = 'url(#gSky)'}) => <rect width={W} height={H} fill={fill} />;
const Ground: React.FC<{y: number; c: string; c2?: string}> = ({y, c, c2}) => (
  <g><rect x="-100" y={y} width={W + 200} height={H - y + 200} fill={c} />{c2 && <rect x="-100" y={y} width={W + 200} height="14" fill={c2} />}</g>
);
const Pigeon: React.FC<{x: number; y: number; t: number; i: number}> = ({x, y, t, i}) => {
  const f = Math.sin(t * 9 + i * 2) * 5;
  return <g transform={`translate(${x} ${y})`}><ellipse cx="0" cy="0" rx="14" ry="9" fill="#9AA0A4" /><circle cx="12" cy="-6" r="6" fill="#868C90" /><path d={`M-10 -3 q-14 ${-14 - f} -26 ${-6 + f}`} stroke="#8a9094" strokeWidth="5" fill="none" strokeLinecap="round" /></g>;
};
const Taxi: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-170 -20 V-70 Q-170 -90 -140 -92 L-80 -100 L-50 -150 H70 L110 -100 L160 -92 Q180 -86 180 -60 V-20 Z" fill="#F6F3EA" />
    <path d="M-44 -142 H64 L98 -100 H-72 Z" fill="#6F93A5" /><rect x="-26" y="-176" width="60" height="26" rx="6" fill={P.mustard} />
    <rect x="-170" y="-48" width="350" height="10" fill="#E2DCC9" />
    <circle cx="-100" cy="-14" r="32" fill="#2c2b29" /><circle cx="-100" cy="-14" r="13" fill="#b9b6ac" /><circle cx="108" cy="-14" r="32" fill="#2c2b29" /><circle cx="108" cy="-14" r="13" fill="#b9b6ac" />
  </g>
);
const Duck: React.FC<{x: number; y: number; t: number; i: number}> = ({x, y, t, i}) => (
  <g transform={`translate(${x + Math.sin(t * 0.6 + i) * 24} ${y + Math.sin(t * 1.4 + i) * 3})`}>
    <ellipse cx="0" cy="0" rx="34" ry="20" fill="#F2D8A6" /><circle cx="28" cy="-18" r="14" fill="#3E7B54" /><path d="M40 -18 l16 4 -16 6z" fill="#E59A3E" /><circle cx="32" cy="-21" r="2.4" fill="#222" />
    <path d="M-34 -2 q-12 -8 -14 -22 q18 4 22 16z" fill="#E2C48A" />
  </g>
);
const Bust: React.FC<{x: number; y: number; c: string; hair: string; s?: number; long?: boolean; hat?: string; lean?: number; sleep?: boolean}> = ({x, y, c, hair, s = 1, long, hat, lean = 0, sleep}) => (
  <g transform={`translate(${x} ${y}) rotate(${lean}) scale(${s})`}>
    <rect x="-70" y="40" width="140" height="190" rx="50" fill={c} />
    {long && <path d="M-46 -20 Q-66 80 -40 120 L-20 40Z M46 -20 Q66 80 40 120 L20 40Z" fill={hair} />}
    <circle cx="0" cy="0" r="52" fill={P.skin} />
    <path d="M-52 -4 A52 52 0 0 1 52 -4 Q0 -48 -52 -4Z" fill={hair} />
    {sleep ? <path d="M-28 6 q10 8 20 0 M10 6 q10 8 20 0" stroke="#3a2a22" strokeWidth="4" fill="none" strokeLinecap="round" /> : <><circle cx="-18" cy="8" r="4.5" fill="#2a1f1a" /><circle cx="18" cy="8" r="4.5" fill="#2a1f1a" /></>}
    <path d="M-14 28 q14 12 28 0" stroke="#8a4b3a" strokeWidth="4" fill="none" strokeLinecap="round" />
    <circle cx="-32" cy="22" r="8" fill="#E58D7A" opacity=".5" /><circle cx="32" cy="22" r="8" fill="#E58D7A" opacity=".5" />
    {hat && <path d={`M-55 -8 Q0 -92 55 -8Z`} fill={hat} />}
  </g>
);

/* 1 ─ plane over the Alps */
export const Plane: React.FC<SceneProps> = ({p, t}) => {
  const rs = rise(p, 0, 0.55);
  const px = lerp(-120, 700, easeIO(p)), py = lerp(980, 760, p) + Math.sin(t * 1.3) * 10;
  return (
    <g>
      <Sky fill="url(#gWarm)" />
      <Sun x={820} y={420} r={110} />
      <Layer p={p} depth={0.25}><Cloud x={80} y={330} s={0.9} c="#FFF6E6" sh="#F3E4CC" /><Cloud x={640} y={560} s={0.7} c="#FFF6E6" sh="#F3E4CC" /></Layer>
      <Layer p={p} depth={0.5} dx={120}>
        <g transform={`translate(0 ${(1 - rs) * 420})`}>
          <Peak x={120} base={1500} h={560} w={340} c="#B9C9D2" shade="#9FB1BD" />
          <Peak x={900} base={1500} h={620} w={380} c="#B9C9D2" shade="#9FB1BD" />
        </g>
      </Layer>
      <Layer p={p} depth={0.8} dx={160} shadow={2}>
        <g transform={`translate(0 ${(1 - rs) * 520})`}>
          <Peak x={330} base={1650} h={820} w={460} c={P.rock} shade={P.rock2} /><Peak x={720} base={1700} h={700} w={420} c="#8F9BA0" shade="#76838A" snow={0.34} />
          <Hill y={1560} amp={30} c={P.grass3} seed={3} />
        </g>
      </Layer>
      <g transform={`translate(${px} ${py}) rotate(-4) scale(1.5)`} filter="url(#sh3)">
        <path d="M-210 0 Q-180 -34 -70 -40 L170 -40 Q260 -34 300 0 Q260 30 170 32 L-70 32 Q-180 30 -210 0Z" fill="#F7F5EE" />
        <path d="M-210 0 L-290 -110 L-240 -112 L-150 -40Z" fill="#E7E3D6" />
        <path d="M-40 -2 L-150 100 L-70 104 L90 8Z" fill="#DAD5C5" /><path d="M-10 -34 L-120 -128 L-50 -126 L90 -36Z" fill="#E7E3D6" />
        <rect x="-60" y="-24" width="230" height="8" fill={P.red} />
        {Array.from({length: 11}).map((_, i) => <rect key={i} x={-30 + i * 17} y="-14" width="9" height="11" rx="3" fill="#5F7F92" />)}
        <path d="M250 -22 Q282 -14 292 0 L240 0Z" fill="#5F7F92" /><ellipse cx="50" cy="40" rx="26" ry="14" fill="#B9B3A2" />
      </g>
      <Layer p={p} depth={1.5} dx={340}><Cloud x={-260 + t * 40} y={1180} s={1.9} /><Cloud x={760 - t * 30} y={1500} s={2.3} /></Layer>
      <Layer p={p} depth={0.4}><Birds x={800} y={260} t={t} n={3} /></Layer>
    </g>
  );
};

/* 2 ─ arrival in Milan */
export const Arrive: React.FC<SceneProps> = ({p, t}) => {
  const fx = lerp(-380, 360, rise(p, 0, 0.8));
  const w = t * 1.4;
  return (
    <g>
      <Sky />
      <Layer p={p} depth={0.15}>
        {[[40, 760, 120, 520], [170, 840, 110, 440], [770, 700, 130, 580], [920, 800, 150, 480]].map(([x, y, bw, bh], i) => <rect key={i} x={x} y={y} width={bw} height={bh} fill="#C9D3D3" />)}
        <rect x="430" y="520" width="90" height="760" fill="#D3DAD6" /><rect x="430" y="520" width="30" height="760" fill="#C0C9C6" />
      </Layer>
      <Layer p={p} depth={0.5} shadow={1}>
        <House x={-20} y={960} w={330} h={470} c={P.salmon} roof={P.brick2} cols={3} rows={4} shutter="#7E9486" arch />
        <House x={320} y={1030} w={300} h={400} c={P.ochre} roof={P.brick} cols={3} rows={3} shutter="#6F8C7A" />
        <House x={640} y={940} w={260} h={490} c={P.sand} roof={P.terracotta} cols={2} rows={4} shutter="#B65A3C" arch />
        <House x={900} y={1010} w={260} h={420} c={P.pink} roof={P.brick2} cols={2} rows={3} shutter="#7E9486" />
      </Layer>
      <Ground y={1430} c="#B4AA95" c2="#9E947F" />
      <rect x="-100" y="1560" width={W + 200} height="360" fill="#A29882" />
      {[...Array(8)].map((_, i) => <rect key={i} x={-40 + i * 160} y="1740" width="90" height="10" fill="#E8E2D2" opacity=".7" />)}
      <Layer p={p} depth={1.0} shadow={2} dx={110}>
        <Taxi x={880 - t * 14} y={1500} s={1.5} />
        <Suitcase x={fx - 150} y={1640} s={1.5} c={P.navy} />
        <Person kind="dad" x={fx - 60} y={1650} s={1.5} w={w} />
        <Stroller x={fx + 170} y={1650} s={1.6} w={w} />
        <Person kind="mum" x={fx + 310} y={1650} s={1.5} w={w + 0.3} />
      </Layer>
    </g>
  );
};

/* 3 ─ Duomo */
export const DuomoScene: React.FC<SceneProps> = ({p, t}) => (
  <g>
    <Sky fill="url(#gWarm)" />
    <Sun x={160} y={420} r={80} />
    <Layer p={p} depth={0.2}><Cloud x={560} y={300} s={0.9} c="#FFF6E6" sh="#F6E4CC" /><Cloud x={-40} y={620} s={0.7} c="#FFF6E6" sh="#F6E4CC" /></Layer>
    <Layer p={p} depth={0.5} shadow={2} zoom={0.1}>
      <House x={-60} y={980} w={290} h={520} c={P.sand} roof={P.terracotta} cols={3} rows={5} arch shutter={P.brick} />
      <House x={850} y={960} w={280} h={540} c={P.salmon} roof={P.terracotta} cols={3} rows={5} arch shutter={P.brick} />
      <Duomo x={540} base={1480} s={1.42} />
    </Layer>
    <Ground y={1470} c="#CBBFA6" c2="#B3A78E" />
    {[...Array(7)].map((_, i) => <rect key={i} x={-60 + i * 180} y={1580 + (i % 2) * 120} width="150" height="8" fill="#B3A78E" opacity=".7" />)}
    <Layer p={p} depth={1.1} dx={90}>
      {[0, 1, 2, 3, 4, 5].map((i) => <Pigeon key={i} x={120 + i * 150 + Math.sin(t * 0.5 + i) * 12} y={1520 + (i % 3) * 60} t={t} i={i} />)}
      <g style={{filter: 'none'}}>
        <Person kind="dad" x={lerp(340, 460, p)} y={1740} s={1.35} w={t * 1.1} dir={1} />
        <Person kind="mum" x={lerp(560, 680, p)} y={1740} s={1.28} w={t * 1.1 + 0.4} />
        <Person kind="kid" x={lerp(470, 590, p)} y={1760} s={1.45} w={t * 1.6 + 0.2} />
      </g>
    </Layer>
  </g>
);

/* 4 ─ park + duck pond */
export const Park: React.FC<SceneProps> = ({p, t}) => {
  const r = mulberry(21);
  return (
    <g>
      <Sky />
      <Layer p={p} depth={0.2}><Cloud x={120} y={320} s={0.8} /><Cloud x={700} y={470} s={0.6} /></Layer>
      <Layer p={p} depth={0.4}><Hill y={900} amp={50} c="#9DBB74" seed={4} /></Layer>
      <Layer p={p} depth={0.6} shadow={1}>
        {[...Array(9)].map((_, i) => <RoundTree key={i} x={i * 140 - 20} y={1030 + r() * 40} s={0.8 + r() * 0.5} c={i % 2 ? P.grass : P.olive} c2={P.grass2} />)}
      </Layer>
      <Layer p={p} depth={0.8}>
        <Hill y={1060} amp={30} c={P.grass} seed={7} />
        <ellipse cx="500" cy="1250" rx="560" ry="150" fill={P.water2} /><ellipse cx="500" cy="1240" rx="540" ry="135" fill={P.water} />
        <Ripples y0={1180} y1={1320} t={t} n={7} x0={100} x1={900} />
        {[0, 1, 2].map((i) => <Duck key={i} x={260 + i * 220} y={1230 + (i % 2) * 40} t={t} i={i} />)}
        {[...Array(5)].map((_, i) => <g key={i} transform={`translate(${60 + i * 220} ${1390 + (i % 2) * 30})`}><path d="M0 0 q-6-34 0-60" stroke="#5E7F3A" strokeWidth="6" fill="none" /><circle cx="0" cy="-64" r="9" fill={i % 2 ? '#F4B6C2' : '#F6E08A'} /></g>)}
      </Layer>
      <rect x="-100" y="1480" width={W + 200} height="500" fill="#7EA250" />
      <path d="M-100 1700 Q500 1580 1200 1700 V1800 Q500 1680 -100 1800Z" fill="#D9C7A0" />
      <Layer p={p} depth={1.1} shadow={2} dx={80}>
        <g transform="translate(130 1700)"><rect x="-90" y="-210" width="14" height="210" fill="#C8472F" /><path d="M-76 -210 q170 20 170 190 h-22 q-5 -140 -148 -158Z" fill="#E0B25F" /><rect x="-120" y="-10" width="140" height="10" fill="#8a6a45" /></g>
        <Person kind="dad" x={lerp(300, 440, p)} y={1750} s={1.4} w={t * 1.1} />
        <Person kind="kid" x={lerp(470, 610, p)} y={1765} s={1.5} w={t * 1.5 + 0.3} />
        <Person kind="mum" x={lerp(620, 760, p)} y={1750} s={1.35} w={t * 1.1 + 0.4} />
      </Layer>
    </g>
  );
};

/* 5 ─ Frecciarossa through the Po valley */
export const FastTrain: React.FC<SceneProps> = ({p, t}) => {
  const tx = lerp(-200, 2100, easeIO(p));
  const r = mulberry(31);
  return (
    <g>
      <Sky fill="url(#gWarm)" />
      <Sun x={860} y={520} r={90} />
      <Layer p={p} depth={0.2}><Cloud x={80} y={360} s={0.8} c="#FFF6E6" sh="#F6E4CC" /><Hill y={1000} amp={50} c="#A9BE86" seed={2} /></Layer>
      <Layer p={p} depth={0.5} dx={200}><Hill y={1110} amp={60} c="#8FAE6A" seed={5} />{[...Array(10)].map((_, i) => <Cypress key={i} x={i * 130 - 40} y={1120 + (i % 3) * 14} s={0.8 + (i % 4) * 0.12} />)}
        <House x={180} y={1030} w={120} h={90} c={P.sand} roof={P.brick} cols={2} rows={1} gable /><House x={760} y={1020} w={140} h={100} c={P.salmon} roof={P.brick2} cols={2} rows={1} gable /></Layer>
      <Layer p={p} depth={0.9} dx={300}><Hill y={1240} amp={40} c="#7A9F58" seed={9} /></Layer>
      <rect x="-100" y="1360" width={W + 200} height="60" fill="#7B7466" /><rect x="-100" y="1396" width={W + 200} height="14" fill="#5A5448" />
      <g filter="url(#sh2)"><Train x={tx} y={1380} s={1.15} c1="#F6F3EA" c2="#C8312B" n={3} /></g>
      {[...Array(9)].map((_, i) => <rect key={i} x={((i * 220 - t * 700) % 2300) - 200} y={1360 + (i % 3) * 20} width="190" height="3" fill="#fff" opacity=".35" />)}
      <rect x="-100" y="1440" width={W + 200} height="500" fill="#6F9450" />
      {[...Array(6)].map((_, i) => <g key={i} transform={`translate(${(((i * 260 - t * 900) % 1700) + 1700) % 1700 - 300} 1560)`}><rect x="-5" y="-260" width="10" height="300" fill="#4A4036" /><rect x="-40" y="-250" width="80" height="8" fill="#4A4036" /></g>)}
      {[...Array(14)].map((_, i) => <ellipse key={i} cx={r() * 1100} cy={1520 + r() * 340} rx={20 + r() * 40} ry={8 + r() * 10} fill={i % 2 ? '#80A55E' : '#628A47'} opacity=".6" />)}
    </g>
  );
};

/* 6 ─ Venice, Grand Canal from the vaporetto */
export const Venice: React.FC<SceneProps> = ({p, t}) => {
  const colors = [P.salmon, P.ochre, P.pink, P.sand, P.terracotta, '#E6A66F'];
  const r = mulberry(41);
  const facade = (x0: number, dir: number) => (
    <g>
      {[0, 1, 2].map((i) => {
        const w = 230 + r() * 60, h = 300 + r() * 160;
        const x = x0 + dir * i * 230;
        return <House key={i} x={dir > 0 ? x : x - w} y={1180 - h} w={w} h={h} c={colors[(i * 2 + (dir > 0 ? 1 : 0)) % 6]} roof={P.brick2} cols={2} rows={Math.floor(h / 100)} arch gable={i % 2 === 0} shutter="#6F8C7A" />;
      })}
    </g>
  );
  const boatX = lerp(880, 580, rise(p, 0, 1));
  return (
    <g>
      <Sky fill="url(#gWarm)" />
      <Layer p={p} depth={0.2}><Cloud x={60} y={300} s={0.8} c="#FFF6E6" sh="#F6E4CC" /><Cloud x={640} y={460} s={0.6} c="#FFF6E6" sh="#F6E4CC" /></Layer>
      <Layer p={p} depth={0.35}>
        <g transform="translate(540 1030)"><path d="M-130 150 V0 Q-130 -150 0 -190 Q130 -150 130 0 V150Z" fill={P.marble} /><path d="M0 -190 Q130 -150 130 0 V150 H20 Q20 -60 0 -190Z" fill={P.marble2} opacity=".7" /><rect x="-8" y="-260" width="16" height="80" fill={P.marble} /><circle cx="0" cy="-268" r="10" fill={P.ochre} />
          <path d="M-250 150 V50 Q-250 -50 -190 -70 Q-130 -40 -130 50 V150Z" fill={P.marble2} /></g>
      </Layer>
      <Layer p={p} depth={0.6} shadow={1}>{facade(-30, 1)}{facade(1110, -1)}</Layer>
      <Layer p={p} depth={0.7} shadow={1}>
        <g transform="translate(540 1190)"><path d="M-280 0 Q0 -180 280 0 V30 H-280Z" fill={P.stone} /><path d="M-240 30 Q0 -120 240 30Z" fill="#9AB5BD" /><rect x="-300" y="26" width="600" height="14" fill={P.stone2} />{[...Array(9)].map((_, i) => <rect key={i} x={-200 + i * 50} y={-70 + Math.abs(i - 4) * 14} width="10" height="40" fill="#7d725f" />)}</g>
      </Layer>
      <rect x="-100" y="1180" width={W + 200} height="800" fill="url(#gWater)" />
      <Ripples y0={1230} y1={1760} t={t} n={16} />
      <Layer p={p} depth={0.7}><Gondola x={lerp(1150, 150, p)} y={1262} s={0.5} flip /></Layer>
      <Layer p={p} depth={1.0} shadow={2} dx={90}>
        <Vaporetto x={boatX} y={1700} s={1.3} />
        <Person kind="dad" x={boatX - 220} y={1655} s={1.25} still />
        <Person kind="mum" x={boatX - 80} y={1655} s={1.2} still />
        <Person kind="kid" x={boatX + 30} y={1655} s={1.3} still />
      </Layer>
      <Birds x={160} y={560} t={t} n={4} />
    </g>
  );
};

/* 7 ─ gelato */
export const GelatoScene: React.FC<SceneProps> = ({p, t}) => {
  const bob = Math.sin(t * 3) * 6;
  return (
    <g>
      <rect width={W} height={H} fill="#F6D9B0" />
      <Layer p={p} depth={0.3}>{[[-40, 700, 300, 800, P.salmon], [250, 560, 300, 940, P.ochre], [520, 740, 280, 760, P.pink], [780, 600, 340, 900, '#E6A66F']].map(([x, y, w, h, c], i) => <House key={i} x={x as number} y={y as number} w={w as number} h={h as number} c={c as string} roof={P.brick2} cols={2} rows={6} arch gable={i % 2 === 0} />)}</Layer>
      <rect width={W} height={H} fill="#F6D9B0" opacity=".5" />
      <Layer p={p} depth={1.0} shadow={3} zoom={0.12}>
        <g transform={`translate(540 ${760 + bob}) rotate(${Math.sin(t * 2) * 3})`}><Gelato x={0} y={0} s={2.2} /></g>
        <g transform="translate(540 1640)">
          <circle cx="0" cy="0" r="210" fill={P.skin} /><circle cx="-84" cy="-10" r="12" fill="#2a1f1a" /><circle cx="84" cy="-10" r="12" fill="#2a1f1a" />
          <path d="M-210 -40 A210 210 0 0 1 210 -40 Q0 -240 -210 -40Z" fill={P.red} /><circle cx="0" cy="-196" r="34" fill={P.red} />
          <path d="M-70 60 Q0 130 70 60 Q0 90 -70 60Z" fill="#8a3b35" /><circle cx="-130" cy="46" r="30" fill="#E58D7A" opacity=".55" /><circle cx="130" cy="46" r="30" fill="#E58D7A" opacity=".55" />
          <circle cx="34" cy="94" r="22" fill="#F1B6C3" opacity=".85" />
        </g>
      </Layer>
      {[...Array(10)].map((_, i) => { const a = i * 0.63 + t * 0.8; const sz = 10 + (i % 3) * 5; return <path key={i} d={`M0 ${-sz} L${sz * 0.3} ${-sz * 0.3} L${sz} 0 L${sz * 0.3} ${sz * 0.3} L0 ${sz} L${-sz * 0.3} ${sz * 0.3} L${-sz} 0 L${-sz * 0.3} ${-sz * 0.3}Z`} fill="#FFF6D8" transform={`translate(${540 + Math.cos(a) * (360 + (i % 3) * 40)} ${900 + Math.sin(a * 1.3) * 420}) scale(${0.8 + Math.sin(t * 4 + i) * 0.3})`} />; })}
    </g>
  );
};

/* 8 ─ Swiss train up the valley */
export const SwissTrain: React.FC<SceneProps> = ({p, t}) => {
  const tx = lerp(-100, 1900, easeIO(p));
  return (
    <g>
      <Sky fill="url(#gSky)" />
      <Layer p={p} depth={0.2}><Peak x={200} base={1100} h={640} w={380} c="#B6C8D2" shade="#9DB1BE" /><Peak x={700} base={1100} h={760} w={440} c="#B6C8D2" shade="#9DB1BE" /><Peak x={1050} base={1100} h={520} w={330} c="#B6C8D2" shade="#9DB1BE" /></Layer>
      <Layer p={p} depth={0.45} shadow={1}><Peak x={420} base={1240} h={620} w={420} c={P.rock} shade={P.rock2} /><Hill y={1200} amp={36} c="#7FA35A" seed={12} /></Layer>
      <Layer p={p} depth={0.7} dx={160}>
        <Hill y={1280} amp={40} c={P.grass} seed={8} />
        {[...Array(11)].map((_, i) => <Pine key={i} x={i * 110 - 20} y={1290 + (i % 3) * 18} s={0.8 + (i % 3) * 0.25} />)}
        {[[140, 1250], [640, 1240], [900, 1270]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x="0" y="-70" width="90" height="70" fill="#9A6B45" /><path d="M-12 -70 L45 -120 L102 -70Z" fill="#7A3E2A" /><rect x="30" y="-46" width="20" height="46" fill="#5D3B26" /><rect x="8" y="-56" width="16" height="16" fill="#E8D5A0" /></g>)}
      </Layer>
      <rect x="-100" y="1380" width={W + 200} height="70" fill="#7B7466" /><rect x="-100" y="1420" width={W + 200} height="14" fill="#5A5448" />
      <g filter="url(#sh2)"><Train x={tx} y={1400} s={1.1} c1="#CC3B2C" c2="#F4F1E8" n={3} /></g>
      <rect x="-100" y="1450" width={W + 200} height="500" fill="#6F9A50" />
      {[...Array(8)].map((_, i) => { const x = ((i * 200 + 60 - p * 500) % 1300 + 1300) % 1300 - 100; return <g key={i} transform={`translate(${x} ${1640 + (i % 3) * 70})`}><path d="M0 0 q-5 -50 0 -80" stroke="#5E7F3A" strokeWidth="6" fill="none" /><circle cx="0" cy="-84" r="10" fill={i % 2 ? '#fff' : '#F6E08A'} /></g>; })}
    </g>
  );
};

/* 9 ─ Bellinzona castle, running on the grass */
export const Castle: React.FC<SceneProps> = ({p, t}) => {
  const tower = (x: number, y: number, w: number, h: number) => (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={P.stone} /><rect x={x + w * 0.7} y={y} width={w * 0.3} height={h} fill={P.stone2} opacity=".8" />
      <rect x={x - 12} y={y - 36} width={w + 24} height="40" fill={P.stone2} />
      {[...Array(Math.floor((w + 24) / 36))].map((_, i) => <rect key={i} x={x - 12 + i * 36 + 4} y={y - 66} width="22" height="34" fill={P.stone2} />)}
      <rect x={x + w / 2 - 8} y={y + 40} width="16" height="52" rx="8" fill="#4d4a48" />
    </g>
  );
  return (
    <g>
      <Sky />
      <Layer p={p} depth={0.2}><Peak x={150} base={1000} h={460} w={330} c="#B6C8D2" shade="#9DB1BE" /><Peak x={870} base={1000} h={520} w={360} c="#B6C8D2" shade="#9DB1BE" /><Cloud x={400} y={330} s={0.8} /></Layer>
      <Layer p={p} depth={0.5} shadow={2} zoom={0.1}>
        <Hill y={1060} amp={30} c={P.grass2} seed={3} x0={-100} x1={1200} />
        <g transform="translate(0 40)">{tower(120, 800, 170, 330)}{tower(780, 760, 190, 370)}
          <rect x="280" y="900" width="510" height="230" fill={P.stone} /><rect x="280" y="900" width="510" height="26" fill={P.stone2} />{[...Array(14)].map((_, i) => <rect key={i} x={286 + i * 36} y={874} width="22" height="30" fill={P.stone2} />)}
          {[...Array(7)].map((_, i) => <rect key={i} x={330 + i * 70} y={960} width="12" height="40" rx="6" fill="#4d4a48" />)}
          {tower(470, 700, 130, 430)}<path d="M470 640 L535 560 L600 640Z" fill={P.red} /><rect x="533" y="500" width="4" height="70" fill="#444" /><rect x="537" y="500" width="40" height="28" fill={P.red} /><rect x="553" y="508" width="8" height="12" fill="#fff" /><rect x="549" y="512" width="16" height="4" fill="#fff" /></g>
      </Layer>
      <rect x="-100" y="1230" width={W + 200} height="800" fill="#7FA757" />
      <Layer p={p} depth={0.9}><Hill y={1320} amp={30} c="#6E9A4D" seed={6} />{[...Array(5)].map((_, i) => <Pine key={i} x={80 + i * 230} y={1360} s={1.1 + (i % 2) * 0.3} />)}</Layer>
      <rect x="-100" y="1520" width={W + 200} height="500" fill="#8DB462" />
      <Layer p={p} depth={1.2} dx={120} shadow={1}>
        <Person kind="kid" x={lerp(100, 700, easeIO(p))} y={1750} s={2.1} w={t * 2.4} />
        <Person kind="dad" x={lerp(-160, 360, easeIO(p))} y={1700} s={1.45} w={t * 1.4} />
        <Person kind="mum" x={lerp(-340, 190, easeIO(p))} y={1700} s={1.4} w={t * 1.4 + 0.5} />
      </Layer>
    </g>
  );
};

/* 10 ─ cable car above Locarno */
export const CableCar: React.FC<SceneProps> = ({p, t}) => {
  const lineY = (x: number) => 1500 - (x + 100) * 0.78;
  const cx = lerp(200, 800, easeIO(p));
  return (
    <g>
      <Sky fill="url(#gSky)" />
      <Sun x={180} y={420} r={80} />
      <Layer p={p} depth={0.25}><Peak x={260} base={1000} h={620} w={420} c="#B6C8D2" shade="#9DB1BE" /><Peak x={780} base={1000} h={800} w={500} c="#B6C8D2" shade="#9DB1BE" /><Cloud x={400} y={320} s={0.9} /></Layer>
      <Layer p={p} depth={0.5} shadow={1}><Peak x={900} base={1180} h={560} w={420} c={P.rock} shade={P.rock2} snow={0.3} /><Hill y={1150} amp={40} c="#6B9150" seed={6} /></Layer>
      <rect x="-100" y="1240" width={W + 200} height="700" fill="url(#gWater)" opacity=".9" />
      <Layer p={p} depth={0.7}><Ripples y0={1260} y1={1500} t={t} n={9} />
        {[...Array(9)].map((_, i) => <g key={i} transform={`translate(${460 + i * 56} ${1250})`}><rect x="0" y="-28" width="40" height="28" fill={[P.salmon, P.ochre, P.pink][i % 3]} /><path d="M-4 -28 L20 -46 L44 -28Z" fill={P.brick2} /></g>)}</Layer>
      <Layer p={p} depth={0.9} dx={100}>
        <Hill y={1480} amp={20} c={P.grass3} seed={14} />
        <path d="M-100 1960 V1420 Q150 1400 340 1560 Q420 1700 560 1960Z" fill="#4E7A46" />
        <Palm x={120} y={1560} s={1.5} /><Palm x={300} y={1640} s={1.2} />
      </Layer>
      <line x1="-100" y1={lineY(-100)} x2="1180" y2={lineY(1180)} stroke="#2b2b2b" strokeWidth="7" />
      <g filter="url(#sh3)"><Cabin x={cx} y={lineY(cx) + 110} s={1.5} sway={Math.sin(t * 1.6) * 3} /></g>
      <Birds x={700} y={420} t={t} n={4} />
    </g>
  );
};

/* 11 ─ alpine viewpoint */
export const Viewpoint: React.FC<SceneProps> = ({p, t}) => (
  <g>
    <Sky fill="url(#gSky)" />
    <Sun x={860} y={380} r={100} />
    <Layer p={p} depth={0.2}><Peak x={140} base={1180} h={760} w={440} c="#B2C6D1" shade="#98ADBA" /><Peak x={560} base={1180} h={900} w={520} c="#B2C6D1" shade="#98ADBA" /><Peak x={980} base={1180} h={700} w={420} c="#B2C6D1" shade="#98ADBA" /></Layer>
    <Layer p={p} depth={0.45} shadow={2}><Peak x={320} base={1360} h={760} w={480} c={P.rock} shade={P.rock2} /><Peak x={820} base={1360} h={640} w={420} c="#8F9BA0" shade="#76838A" /></Layer>
    <Layer p={p} depth={1.4} dx={300}><Cloud x={-200 + t * 30} y={980} s={2} /><Cloud x={600 - t * 24} y={1180} s={1.6} /></Layer>
    <Layer p={p} depth={0.9}><path d="M-100 1960 V1480 Q300 1400 700 1470 Q1000 1500 1200 1440 V1960Z" fill="#8A8F83" /><path d="M-100 1560 Q300 1480 700 1550 Q1000 1580 1200 1520 V1580 Q1000 1640 700 1610 Q300 1540 -100 1620Z" fill="#7C8176" />
      {[...Array(5)].map((_, i) => <ellipse key={i} cx={100 + i * 240} cy={1700 + (i % 2) * 60} rx="60" ry="26" fill={i % 2 ? '#7C8176' : '#9A9F93'} />)}</Layer>
    <Layer p={p} depth={1.1} shadow={2}>
      <Person kind="dad" x={330} y={1590} s={1.55} still /><Person kind="kid" x={470} y={1600} s={1.7} still /><Person kind="mum" x={600} y={1590} s={1.5} still />
    </Layer>
    <Birds x={160} y={520} t={t} n={4} />
  </g>
);

/* 12 ─ Varenna, Lake Como */
export const Como: React.FC<SceneProps> = ({p, t}) => {
  const r = mulberry(51);
  const cols = [P.salmon, P.ochre, P.pink, P.sand, P.terracotta, '#E6A66F', '#D98E7A'];
  const houses = [...Array(18)].map((_, i) => {
    const row = Math.floor(i / 6), col = i % 6;
    const w = 150 + r() * 40, h = 130 + r() * 70;
    return <House key={i} x={40 + col * 170 + row * 40 - (r() * 20)} y={1000 - row * 120 - h * 0.4 + 120} w={w} h={h} c={cols[Math.floor(r() * cols.length)]} roof={P.brick2} cols={2} rows={2} shutter="#6F8C7A" gable={i % 3 === 0} />;
  });
  return (
    <g>
      <Sky fill="url(#gWarm)" />
      <Layer p={p} depth={0.2}><Hill y={640} amp={120} c="#9DB8B0" seed={4} period={700} /><Cloud x={560} y={300} s={0.8} c="#FFF6E6" sh="#F6E4CC" /></Layer>
      <Layer p={p} depth={0.4}><Hill y={800} amp={80} c="#7FA394" seed={3} period={620} /></Layer>
      <Layer p={p} depth={0.6}><Hill y={940} amp={50} c="#6A9482" seed={9} /></Layer>
      <Layer p={p} depth={0.8} shadow={1}>{houses}
        <g transform="translate(820 880)"><rect x="-30" y="-330" width="60" height="330" fill={P.sand} /><rect x="-36" y="-350" width="72" height="26" fill={P.stone2} /><path d="M-36 -350 L0 -420 L36 -350Z" fill={P.brick2} /><path d="M-10 -280 V-230 A10 10 0 0 1 10 -230 V-280Z" fill="#4d4a48" /></g></Layer>
      <rect x="-100" y="1230" width={W + 200} height="800" fill="url(#gWater)" />
      <Layer p={p} depth={0.9}><g opacity=".3" transform="translate(0 2460) scale(1 -1)">{houses}</g></Layer>
      <Ripples y0={1260} y1={1700} t={t} n={14} />
      <Layer p={p} depth={1.0}><g transform={`translate(${lerp(1200, -200, p)} 1380)`}><path d="M-60 0 L60 0 L40 -26 L-40 -26Z" fill="#fff" /><rect x="-30" y="-48" width="52" height="24" fill="#C8472F" /></g></Layer>
      <rect x="-100" y="1700" width={W + 200} height="300" fill="#C9BEA6" /><rect x="-100" y="1700" width={W + 200} height="16" fill="#B3A78E" />
      <Layer p={p} depth={1.2} shadow={2} dx={90}>
        {[...Array(8)].map((_, i) => <g key={i} transform={`translate(${i * 160 - 20} 1700)`}><rect x="-5" y="-110" width="10" height="110" fill="#3b3935" /><circle cx="0" cy="-116" r="8" fill="#3b3935" /></g>)}
        <rect x="-100" y="1612" width={W + 200} height="12" fill="#3b3935" />
        <Person kind="dad" x={lerp(120, 330, p)} y={1860} s={1.5} w={t * 1.1} />
        <Stroller x={lerp(390, 600, p)} y={1860} s={1.7} w={t * 1.1} />
        <Person kind="mum" x={lerp(560, 770, p)} y={1860} s={1.45} w={t * 1.1 + 0.4} />
      </Layer>
    </g>
  );
};

/* 13 ─ ferry to Bellagio */
export const FerryScene: React.FC<SceneProps> = ({p, t}) => {
  const fx = lerp(-100, 1000, easeIO(p));
  return (
    <g>
      <Sky fill="url(#gWarm)" />
      <Sun x={200} y={440} r={90} />
      <Layer p={p} depth={0.2}><Hill y={760} amp={140} c="#9DB8B0" seed={2} period={800} /></Layer>
      <Layer p={p} depth={0.45}><Hill y={900} amp={90} c="#7FA394" seed={6} period={700} /></Layer>
      <Layer p={p} depth={0.65} shadow={1}>
        <path d="M600 1180 Q760 1020 1180 1000 V1180Z" fill="#6A9482" />
        {[...Array(6)].map((_, i) => <House key={i} x={640 + i * 78} y={1090 - (i % 2) * 36} w={72} h={90} c={[P.salmon, P.ochre, P.pink][i % 3]} roof={P.brick2} cols={2} rows={2} />)}
      </Layer>
      <rect x="-100" y="1180" width={W + 200} height="800" fill="url(#gWater)" />
      <Ripples y0={1220} y1={1900} t={t} n={18} />
      <Layer p={p} depth={1.0}>
        <path d={`M${fx - 380} 1560 q-160 20 -320 -10 q160 60 320 70Z`} fill="#fff" opacity=".6" />
        <g filter="url(#sh3)"><Ferry x={fx} y={1600} s={1.5} /></g>
        <Person kind="dad" x={fx - 380} y={1470} s={1.2} still /><Person kind="mum" x={fx - 250} y={1470} s={1.15} still /><Person kind="kid" x={fx - 130} y={1470} s={1.25} still />
        <path d={`M${fx - 450} 1478 H${fx - 20}`} stroke="#E6E0CF" strokeWidth="10" />
      </Layer>
      <Birds x={300} y={560} t={t} n={4} />
    </g>
  );
};

/* 14 ─ lunch by the water */
export const Pasta: React.FC<SceneProps> = ({p, t}) => (
  <g>
    <Sky fill="url(#gWarm)" />
    <Layer p={p} depth={0.2}><Hill y={760} amp={120} c="#9DB8B0" seed={2} period={800} /></Layer>
    <Layer p={p} depth={0.4}><Hill y={920} amp={70} c="#7FA394" seed={6} /></Layer>
    <rect x="-100" y="1000" width={W + 200} height="500" fill="url(#gWater)" /><Ripples y0={1020} y1={1220} t={t} n={7} />
    <rect x="-100" y="1190" width={W + 200} height="260" fill="#CDBFA0" /><rect x="-100" y="1190" width={W + 200} height="16" fill="#B3A78E" />
    {[...Array(14)].map((_, i) => <g key={i} transform={`translate(${i * 90 - 20} 1190)`}><rect x="0" y="-70" width="14" height="70" rx="5" fill="#E8DFC6" /><rect x="-10" y="-82" width="34" height="14" rx="5" fill="#E8DFC6" /></g>)}
    <rect x="-100" y="-0" width="0" height="0" />
    <g transform="translate(170 760)"><rect x="-6" y="0" width="12" height="470" fill="#6B4A32" /><path d="M-220 0 Q0 -170 220 0Z" fill={P.red} /><path d="M-220 0 Q-110 -170 0 -170 Q-70 -70 0 0Z" fill="#E8DFC6" opacity=".9" /></g>
    <rect x="-100" y="1330" width={W + 200} height="700" fill="#F4EDDD" />
    {[...Array(12)].map((_, i) => [...Array(8)].map((_, j) => (i + j) % 2 === 0 ? <rect key={`${i}${j}`} x={-40 + i * 110} y={1330 + j * 90} width="110" height="90" fill={P.red} opacity=".85" /> : null))}
    <Layer p={p} depth={1.0} zoom={0.1} shadow={3}>
      <ellipse cx="540" cy="1640" rx="400" ry="150" fill="#fff" /><ellipse cx="540" cy="1630" rx="330" ry="110" fill="#F1E8D6" />
      <ellipse cx="540" cy="1610" rx="250" ry="86" fill="#F0C060" />
      {[...Array(9)].map((_, i) => <path key={i} d={`M${340 + i * 10} ${1600 + (i % 3) * 8} q80 -50 160 0 t160 6`} stroke="#E0A63E" strokeWidth="10" fill="none" strokeLinecap="round" />)}
      <ellipse cx="520" cy="1580" rx="120" ry="40" fill={P.red} opacity=".92" /><circle cx="470" cy="1568" r="12" fill="#3E7B3E" /><circle cx="560" cy="1574" r="10" fill="#3E7B3E" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${440 + i * 100} 1480 q20 -50 0 -100 q-20 -50 0 -100`} stroke="#fff" strokeWidth="10" fill="none" strokeLinecap="round" opacity={0.5 - i * 0.08} transform={`translate(${Math.sin(t * 2 + i) * 14} ${-((t * 40 + i * 30) % 60)})`} />)}
      <g transform="translate(230 1500) rotate(-20)"><rect x="-6" y="0" width="12" height="150" rx="6" fill="#C9C4BA" /><rect x="-18" y="-60" width="36" height="66" rx="8" fill="#C9C4BA" /></g>
      <path d="M860 1300 h70 l-10 130 h-50Z" fill="#CFE7F0" opacity=".85" /><path d="M870 1360 h50 l-4 70 h-42Z" fill="#E7A66C" opacity=".8" />
    </Layer>
    <Bust x={850} y={985} c={P.mustard} hair={P.hair2} hat={P.red} s={1.5} />
    <ellipse cx="866" cy="1052" rx="16" ry="10" fill="#C8472F" opacity=".75" />
  </g>
);

/* 15 ─ sleepy toddler on the train home */
export const Sleep: React.FC<SceneProps> = ({p, t}) => (
  <g>
    <rect width={W} height={H} fill="#5E4A3E" />
    <g transform="translate(90 190)">
      <rect width="900" height="760" rx="60" fill="#33231B" />
      <clipPath id="win"><rect x="30" y="30" width="840" height="700" rx="40" /></clipPath>
      <g clipPath="url(#win)">
        <rect x="30" y="30" width="840" height="700" fill="url(#gDusk)" />
        <Sun x={640} y={520} r={70} c="#FBD9A0" />
        <g transform={`translate(${-((t * 90) % 900)} 0)`}>{[0, 900].map((o) => <g key={o} transform={`translate(${o} 0)`}><Hill y={520} amp={50} c="#8B6A86" seed={2} x0={0} x1={900} /><Hill y={600} amp={40} c="#6D5470" seed={5} x0={0} x1={900} />{[...Array(5)].map((_, i) => <Cypress key={i} x={i * 190 + 60} y={690} s={0.9} />)}</g>)}</g>
      </g>
      <rect x="30" y="30" width="840" height="700" rx="40" fill="none" stroke="#7A5A44" strokeWidth="14" />
      <rect x="20" y="380" width="860" height="10" fill="#4A3427" />
    </g>
    <rect y="1010" width={W} height={H - 1010} fill="#8E3B32" />
    {[...Array(8)].map((_, i) => <rect key={i} x={i * 140 - 20} y="1010" width="6" height="900" fill="#00000022" />)}
    <Bust x={380} y={1130} c={P.coat} hair={P.hair} s={2.0} long lean={-3} />
    <Bust x={740} y={1190} c={P.teal} hair={P.hair} s={1.9} lean={4} />
    <g transform={`translate(520 ${1420 + Math.sin(t * 1.4) * 5})`}><rect x="-120" y="-20" width="300" height="170" rx="70" fill={P.mustard} /><Bust x={-20} y={-60} c="#D9A33A" hair={P.hair2} hat={P.red} s={1.15} sleep lean={-18} /></g>
    <rect x="-100" y="1780" width={W + 200} height="400" fill="#00000026" />
    {[0, 1, 2].map((i) => <text key={i} x={780 + i * 70} y={1230 - ((t * 40 + i * 30) % 120)} fontFamily={SERIF} fontStyle="italic" fontSize={60 - i * 10} fill="#FBE6C2" opacity={0.7 - ((t * 40 + i * 30) % 120) / 200}>z</text>)}
    <rect width={W} height={H} fill="#FFB36B" opacity=".08" />
  </g>
);

/* 16 ─ relaxed, lakeside bench */
export const Bench: React.FC<SceneProps> = ({p, t}) => (
  <g>
    <Sky fill="url(#gWarm)" />
    <Sun x={540} y={620} r={130} />
    <Layer p={p} depth={0.2}><Hill y={800} amp={110} c="#9DB8B0" seed={2} period={800} /><Cloud x={80} y={360} s={0.8} c="#FFF6E6" sh="#F6E4CC" /></Layer>
    <Layer p={p} depth={0.45}><Hill y={940} amp={70} c="#7FA394" seed={6} /></Layer>
    <rect x="-100" y="1060" width={W + 200} height="800" fill="url(#gWater)" />
    <rect x="440" y="1060" width="200" height="600" fill="#FBE3A0" opacity=".25" />
    <Ripples y0={1090} y1={1500} t={t} n={12} c="#FFF4D6" />
    <Layer p={p} depth={0.7}><g transform={`translate(${lerp(1200, 700, p)} 1180) scale(.45)`}><Ferry x={0} y={0} s={1} /></g>
      <g transform="translate(300 1170)">{[0, 1].map((i) => <Duck key={i} x={i * 90} y={i * 14} t={t} i={i} />)}</g></Layer>
    <Ground y={1500} c="#86A95A" c2="#6B9150" />
    <path d="M-100 1700 H1200 V2000 H-100Z" fill="#CDBFA0" />
    <Layer p={p} depth={1.1} shadow={2}>
      <g transform="translate(540 1740)">
        <rect x="-340" y="-190" width="680" height="24" rx="10" fill="#8A5C3C" /><rect x="-340" y="-110" width="680" height="30" rx="10" fill="#9A6B45" />
        <rect x="-300" y="-84" width="24" height="100" fill="#5E3E2A" /><rect x="276" y="-84" width="24" height="100" fill="#5E3E2A" />
        <Bust x={-190} y={-330} c={P.teal} hair={P.hair} s={1.2} lean={2} /><Bust x={-10} y={-300} c={P.mustard} hair={P.hair2} hat={P.red} s={0.8} /><Bust x={170} y={-330} c={P.coat} hair={P.hair} s={1.15} long lean={-2} />
      </g>
    </Layer>
    {[...Array(7)].map((_, i) => <g key={i} transform={`translate(${((i * 190 + t * 40) % 1300) - 100} ${1560 + (i % 3) * 120})`}><path d="M0 0 q-5 -44 0 -70" stroke="#5E7F3A" strokeWidth="6" fill="none" /><circle cx="0" cy="-74" r="9" fill={i % 2 ? '#fff' : '#F4B6C2'} /></g>)}
  </g>
);

/* 17 ─ the route map */
export const MapScene: React.FC<SceneProps> = ({p, t}) => {
  const pts: Record<string, [number, number, string]> = {
    milan: [470, 1180, 'Milan'], venice: [900, 1210, 'Venice'], bell: [520, 760, 'Bellinzona'], loc: [380, 700, 'Locarno'], var: [640, 880, 'Varenna'], bel: [560, 960, 'Bellagio'],
  };
  const routes: [string, string, number, string][] = [['milan', 'venice', 0.1, 'M470 1180 Q700 1100 900 1210'], ['milan', 'bell', 0.35, 'M470 1180 Q430 960 520 760'], ['bell', 'loc', 0.5, 'M520 760 Q440 700 380 700'], ['milan', 'var', 0.65, 'M470 1180 Q600 1060 640 880'], ['var', 'bel', 0.78, 'M640 880 Q640 930 560 960']];
  const lbl = (k: string, at: number) => { const [x, y, n] = pts[k]; const s = rise(p, at, at + 0.1); return (
    <g key={k} transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={k === 'milan' ? 26 : 18} fill={k === 'milan' ? P.red : P.navy} stroke="#fff" strokeWidth="6" />
      <text x={k === 'loc' ? -34 : 0} y={k === 'loc' ? 14 : k === 'milan' ? 76 : 60} textAnchor={k === 'loc' ? 'end' : 'middle'} fontFamily={SERIF} fontStyle="italic" fontSize={k === 'milan' ? 56 : 44} fill={P.ink}>{n}</text>
    </g>); };
  return (
    <g>
      <rect width={W} height={H} fill={P.cream} />
      <Layer p={p} depth={0.3} dx={30}>
        <path d="M0 600 Q260 520 560 600 T1080 560 V1920 H0Z" fill="#E6DAB9" />
        <path d="M0 640 Q300 760 560 700 Q820 640 1080 720" stroke="#D7C8A0" strokeWidth="6" fill="none" strokeDasharray="4 14" strokeLinecap="round" />
        {[...Array(9)].map((_, i) => <g key={i} transform={`translate(${60 + i * 120} ${510 + (i % 2) * 30})`}><path d="M-60 90 L0 -40 L60 90Z" fill="#D5DCDD" /><path d="M0 -40 L60 90 L18 90Z" fill="#B7C3C6" /><path d="M0 -40 L18 -4 L4 -10 L-6 4 L-20 -8Z" fill="#fff" /></g>)}
        <path d="M600 760 Q640 700 700 880 Q660 960 590 960 Q560 860 600 760Z" fill={P.lake} opacity=".9" />
        <path d="M330 640 Q380 600 410 760 Q390 820 360 800 Q330 720 330 640Z" fill={P.lake} opacity=".9" />
        <path d="M90 1080 Q260 1000 380 1180 Q500 1380 760 1330 Q1000 1280 1000 1480" stroke="#D7C8A0" strokeWidth="10" fill="none" opacity=".6" />
      </Layer>
      <path d="M0 430 H1080" stroke="none" />
      <path d="M-20 640 Q300 600 560 640 T1100 600" stroke={P.red} strokeWidth="5" fill="none" strokeDasharray="14 12" />
      <g transform="translate(820 540) rotate(6)"><rect width="150" height="104" rx="8" fill={P.red} /><rect x="62" y="22" width="26" height="60" fill="#fff" /><rect x="40" y="44" width="70" height="26" fill="#fff" /></g>
      <text x="895" y="700" textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize="30" letterSpacing="6" fill={P.red}>SWITZERLAND</text>
      <text x="800" y="1370" textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize="30" letterSpacing="6" fill={P.mute}>ITALY</text>
      {routes.map(([a, b, at, d], i) => { const s = rise(p, at, at + 0.14); return <path key={i} d={d} stroke={P.coat} strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray="1 22" pathLength={1} style={{strokeDasharray: `${s * 1000} 1000`}} opacity=".95" />; })}
      {lbl('milan', 0.02)}{lbl('venice', 0.14)}{lbl('bell', 0.38)}{lbl('loc', 0.52)}{lbl('var', 0.68)}{lbl('bel', 0.8)}
      <g transform={`translate(${lerp(470, 900, rise(p, 0.1, 0.24))} ${lerp(1180, 1210, rise(p, 0.1, 0.24)) - 50}) scale(${1 - rise(p, 0.28, 0.32)})`}><rect x="-30" y="-14" width="60" height="26" rx="8" fill="#fff" /><rect x="-30" y="-2" width="60" height="6" fill={P.red} /></g>
    </g>
  );
};

/* 18 ─ sunset walk */
export const Sunset: React.FC<SceneProps> = ({p, t}) => {
  const sil = {filter: 'brightness(0.3) sepia(0.5) hue-rotate(-20deg)'} as React.CSSProperties;
  return (
    <g>
      <Sky fill="url(#gDusk)" />
      <Sun x={540} y={980} r={170} c="#FFE2A8" />
      <Layer p={p} depth={0.25}><Hill y={900} amp={120} c="#8E7AA3" seed={2} period={800} /></Layer>
      <Layer p={p} depth={0.45}><Hill y={1020} amp={80} c="#6F5E8C" seed={6} /></Layer>
      <Layer p={p} depth={0.1}><Cloud x={80} y={380} s={0.9} c="#FDE2C4" sh="#F2B997" /><Cloud x={640} y={560} s={0.7} c="#FDE2C4" sh="#F2B997" /></Layer>
      <rect x="-100" y="1130" width={W + 200} height="800" fill="#E8A98A" />
      <rect x="440" y="1130" width="200" height="600" fill="#FFE2A8" opacity=".55" /><Ripples y0={1160} y1={1620} t={t} n={14} c="#FFF2D2" />
      <rect x="-100" y="1650" width={W + 200} height="300" fill="#4A3C5A" /><rect x="-100" y="1650" width={W + 200} height="14" fill="#33283F" />
      <g style={sil}><Layer p={p} depth={1.0}>
        <Person kind="dad" x={lerp(-100, 520, easeIO(p))} y={1850} s={1.7} w={t * 1.0} />
        <Person kind="kid" x={lerp(110, 730, easeIO(p))} y={1860} s={1.9} w={t * 1.4} />
        <Person kind="mum" x={lerp(300, 920, easeIO(p))} y={1850} s={1.65} w={t * 1.0 + 0.3} />
      </Layer></g>
      <Birds x={160} y={560} t={t} n={5} c="#4A3C5A" />
    </g>
  );
};

export const SCENES: Record<string, React.FC<SceneProps>> = {
  plane: Plane, arrive: Arrive, duomo: DuomoScene, park: Park, fast: FastTrain, venice: Venice, gelato: GelatoScene, swiss: SwissTrain, castle: Castle, cable: CableCar,
  view: Viewpoint, como: Como, ferry: FerryScene, pasta: Pasta, sleep: Sleep, bench: Bench, map: MapScene, sunset: Sunset,
};
export {Defs};
