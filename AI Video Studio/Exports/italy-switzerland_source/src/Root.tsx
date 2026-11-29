import React from 'react';
import {Composition, Still} from 'remotion';
import {Trip} from './Trip';
import timing from './timing.json';
import {SceneStill} from './SceneStill';
import {Check, CHECK_N} from './Check';

export const Root: React.FC = () => (
  <>
    <Composition id="Trip" component={Trip} durationInFrames={Math.ceil(timing.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="SceneStill" component={SceneStill} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{id: 'plane', p: 0.5}} />
    <Composition id="Check" component={Check} durationInFrames={CHECK_N} fps={30} width={1080} height={1920} defaultProps={{p: 0.5}} />
  </>
);
