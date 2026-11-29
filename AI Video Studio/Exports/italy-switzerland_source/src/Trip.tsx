import React from 'react';
import {AbsoluteFill, delayRender, continueRender, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Defs, SCENES} from './Scenes';
import {Grain, P, SERIF, SANS, rise, lerp, easeIO} from './kit';
import timing from './timing.json';

if (typeof document !== 'undefined') {
  const h = delayRender('fonts');
  const faces = [
    new FontFace(SANS, `url(${staticFile('fonts/inter-latin-700-normal.woff2')})`, {weight: '700'}),
    new FontFace(SANS, `url(${staticFile('fonts/inter-latin-800-normal.woff2')})`, {weight: '800'}),
    new FontFace(SERIF, `url(${staticFile('fonts/instrument-serif-latin-400-italic.woff2')})`, {style: 'italic'}),
  ];
  Promise.all(faces.map((f) => f.load().then((ff) => (document as any).fonts.add(ff)))).then(() => continueRender(h)).catch(() => continueRender(h));
}

type Sc = {id: string; start: number; end: number; tag?: {day?: string; place: string; date?: string; big?: boolean}};
const scenes = timing.scenes as Sc[];
const FADE = 0.22;

const Tag: React.FC<{tag: NonNullable<Sc['tag']>; t: number; dur: number}> = ({tag, t, dur}) => {
  const show = Math.min(dur - 0.2, 2.6);
  const a = rise(t, 0.15, 0.6) * (1 - rise(t, show - 0.35, show));
  if (a <= 0.01) return null;
  const x = lerp(-60, 0, rise(t, 0.15, 0.7));
  if (tag.big) {
    return (
      <g transform={`translate(${x + 72} 300)`} opacity={a}>
        <text fontFamily={SERIF} fontStyle="italic" fontSize="150" fill="#2B2A28" style={{filter: 'drop-shadow(0 3px 0 rgba(255,246,225,.85))'}}>Italy &amp;</text>
        <text y="150" fontFamily={SERIF} fontStyle="italic" fontSize="150" fill="#2B2A28" style={{filter: 'drop-shadow(0 3px 0 rgba(255,246,225,.85))'}}>Switzerland</text>
        <text y="226" fontFamily={SANS} fontWeight="800" fontSize="34" letterSpacing="9" fill="#C0452F">{tag.place}</text>
      </g>
    );
  }
  return (
    <g transform={`translate(${x + 64} 250)`} opacity={a} filter="url(#sh2)">
      <rect width="420" height="170" rx="22" fill={P.cream} /><rect x="14" y="14" width="392" height="142" rx="14" fill="none" stroke={P.mute} strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round" />
      <text x="36" y="92" fontFamily={SERIF} fontStyle="italic" fontSize="84" fill={P.ink}>{tag.day}</text>
      <text x="36" y="136" fontFamily={SANS} fontWeight="800" fontSize="30" letterSpacing="7" fill={P.coat}>{tag.place}</text>
      <text x="384" y="52" textAnchor="end" fontFamily={SANS} fontWeight="700" fontSize="26" letterSpacing="3" fill={P.mute}>{tag.date}</text>
    </g>
  );
};

const Cta: React.FC<{t: number; dur: number}> = ({t, dur}) => {
  const pop = (a: number) => rise(t, a, a + 0.5);
  return (
    <g>
      <rect width="1080" height="1920" fill={P.cream} />
      {[...Array(14)].map((_, i) => <path key={i} d={`M-40 ${200 + i * 140} Q270 ${150 + i * 140} 540 ${200 + i * 140} T1120 ${200 + i * 140}`} stroke="#E4D6B3" strokeWidth="3" fill="none" />)}
      <g transform={`translate(540 520) rotate(${lerp(-8, -3, pop(0))}) scale(${pop(0)})`} filter="url(#sh3)"><rect x="-300" y="-110" width="600" height="220" rx="24" fill="#fff" /><rect x="-300" y="-110" width="150" height="220" rx="24" fill={P.red} /><rect x="-160" y="-110" width="12" height="220" fill="#F4F1E8" /><text x="-60" y="-24" fontFamily={SANS} fontWeight="800" fontSize="34" letterSpacing="6" fill={P.mute}>MILANO C.LE</text><text x="-60" y="52" fontFamily={SERIF} fontStyle="italic" fontSize="92" fill={P.ink}>Venezia</text></g>
      <g transform={`translate(560 780) rotate(${lerp(8, 4, pop(0.2))}) scale(${pop(0.2)})`} filter="url(#sh3)"><rect x="-300" y="-110" width="600" height="220" rx="24" fill="#fff" /><rect x="-300" y="-110" width="150" height="220" rx="24" fill={P.navy} /><text x="-60" y="-24" fontFamily={SANS} fontWeight="800" fontSize="34" letterSpacing="6" fill={P.mute}>BELLINZONA</text><text x="-60" y="52" fontFamily={SERIF} fontStyle="italic" fontSize="92" fill={P.ink}>Locarno</text></g>
      <text x="540" y="1130" textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize="150" fill={P.ink} opacity={pop(0.5)}>Four days.</text>
      <text x="540" y="1270" textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontSize="104" fill={P.coat} opacity={pop(0.7)}>One small itinerary.</text>
      <g transform={`translate(540 1500) scale(${pop(1.1)})`} filter="url(#sh2)"><rect x="-330" y="-72" width="660" height="144" rx="72" fill={P.ink} /><text y="22" textAnchor="middle" fontFamily={SANS} fontWeight="800" fontSize="54" letterSpacing="4" fill={P.cream}>Comment <tspan fill="#F2B46D">ITALY</tspan></text></g>
      <text x="540" y="1650" textAnchor="middle" fontFamily={SANS} fontWeight="700" fontSize="34" letterSpacing="3" fill={P.mute} opacity={pop(1.3)}>and I will send it to you</text>
    </g>
  );
};

export const Trip: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const g = frame / fps;
  return (
    <AbsoluteFill style={{backgroundColor: P.cream}}>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920">
        <Defs />
        {scenes.map((s, i) => {
          const a0 = s.start - (i === 0 ? 0 : FADE), a1 = s.end + (i === scenes.length - 1 ? 0 : FADE);
          if (g < a0 || g > a1) return null;
          const dur = s.end - s.start;
          const t = g - s.start;
          const p = Math.min(1, Math.max(0, t / dur));
          const fin = i === 0 ? 1 : rise(g, s.start - FADE, s.start);
          const fout = i === scenes.length - 1 ? 1 : 1 - rise(g, s.end - 0.001, s.end + FADE);
          const op = Math.min(fin, fout);
          const k = 1 + 0.035 * (1 - fin);
          const S = SCENES[s.id];
          return (
            <g key={s.id + i} opacity={op} transform={`translate(540 960) scale(${k}) translate(-540 -960)`}>
              {s.id === 'cta' ? <Cta t={t} dur={dur} /> : <S p={p} t={Math.max(0, t)} g={g} />}
              {s.tag && <Tag tag={s.tag} t={t} dur={dur} />}
            </g>
          );
        })}
        <Grain />
        <rect width="1080" height="1920" fill="url(#vig)" />
        <defs><radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset=".6" stopColor="#3a2e1c" stopOpacity="0" /><stop offset="1" stopColor="#3a2e1c" stopOpacity=".28" /></radialGradient></defs>
      </svg>
    </AbsoluteFill>
  );
};
