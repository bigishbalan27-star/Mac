// Single scene at a chosen progress, for quick visual checks: remotion still SceneStill --props='{"id":"venice","p":0.5}'
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Defs, SCENES} from './Scenes';
import {Grain} from './kit';

export const SceneStill: React.FC<{id: string; p: number}> = ({id, p}) => {
  const S = SCENES[id];
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920"><Defs /><S p={p} t={p * 3.2} g={p * 3.2} /><Grain /></svg>
    </AbsoluteFill>
  );
};
