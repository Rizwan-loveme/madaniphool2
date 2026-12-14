import React from 'react';
import {AbsoluteFill, Audio, Sequence} from 'remotion';
import audioFile from './voice.m4a';
import {C, FPS, TOTAL_FRAMES} from './theme';
import {T} from './data';
import {EndFade, Hud, SceneShell, SceneStartProvider, Subtitles} from './Overlay';
import {
  SceneIntro,
  SceneFood,
  SceneWish,
  SceneBird,
  SceneRoast,
  SceneWater,
  SceneDrinks,
  SceneExact,
  SceneReturn,
  SceneSamples,
  SceneSources,
  SceneInterest,
  SceneGoals,
  SceneUs,
  SceneDurood,
} from './Scenes';

type SceneDef = {at: number; Comp: React.FC; push?: number};

// Scene start times follow the silence-aligned word timings (words.json).
const SCENES: SceneDef[] = [
  {at: 0, Comp: SceneIntro, push: 0.03},
  {at: T(10) - 0.15, Comp: SceneFood, push: 0.03},
  {at: T(16) - 0.15, Comp: SceneWish, push: 0.03},
  {at: T(25) - 0.15, Comp: SceneBird, push: 0.03},
  {at: T(34) - 0.15, Comp: SceneRoast, push: 0.03},
  {at: T(45) - 0.15, Comp: SceneWater, push: 0.03},
  {at: T(56) - 0.15, Comp: SceneDrinks, push: 0.03},
  {at: T(64) - 0.15, Comp: SceneExact, push: 0.03},
  {at: T(78) - 0.15, Comp: SceneReturn, push: 0.03},
  {at: T(88) - 0.15, Comp: SceneSamples, push: 0.03},
  {at: T(101) - 0.15, Comp: SceneSources, push: 0.03},
  {at: T(116) - 0.15, Comp: SceneInterest, push: 0.03},
  {at: T(132) - 0.15, Comp: SceneGoals, push: 0.03},
  {at: T(146) - 0.15, Comp: SceneUs, push: 0.03},
  {at: T(158) - 0.15, Comp: SceneDurood, push: 0.03},
];

const OVERLAP = 5; // frames of crossfade on each side of a cut

export const MadaniVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: C.night}}>
      <Audio src={audioFile} />
      {SCENES.map(({at, Comp, push}, i) => {
        const start = Math.round(at * FPS);
        const end = i + 1 < SCENES.length ? Math.round(SCENES[i + 1].at * FPS) : TOTAL_FRAMES;
        const from = Math.max(0, start - (i === 0 ? 0 : OVERLAP));
        const duration = end + OVERLAP - from;
        return (
          <Sequence key={at} from={from} durationInFrames={duration} layout="none">
            <SceneStartProvider value={from}>
              <Sequence from={0} durationInFrames={duration}>
                <SceneShell duration={duration} push={push}>
                  <Comp />
                </SceneShell>
              </Sequence>
            </SceneStartProvider>
          </Sequence>
        );
      })}
      <Subtitles />
      <Hud />
      <EndFade />
    </AbsoluteFill>
  );
};
