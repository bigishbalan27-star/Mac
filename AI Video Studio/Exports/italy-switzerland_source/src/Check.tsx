// One frame per scene (at progress p) for fast review: remotion render Check --sequence
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Defs, SCENES} from './Scenes';
import {Grain} from './kit';
const ids = Object.keys(SCENES);
export const CHECK_N = ids.length;
export const Check: React.FC<{p: number}> = ({p}) => {
  const S = SCENES[ids[useCurrentFrame()]];
  return <AbsoluteFill><svg viewBox="0 0 1080 1920" width="1080" height="1920"><Defs /><S p={p} t={p * 3.2} g={p * 3.2} /><Grain /></svg></AbsoluteFill>;
};
