import React from "react";
import { Audio, Sequence, staticFile } from "remotion";

/**
 * Sound effects from the shared Drive folder (public/sfx). They only mark
 * things that happen inside a scene (badges, counters, checks, typing,
 * caption words). Nothing is placed on the scene-to-scene transitions.
 *
 * Choices were made from the waveforms (onset, length, number of events):
 * single-event clips for UI pops; multi-event packs are trimmed to their
 * first event with `skip`/`len`.
 */
export const S = {
  swipe: "es-ui-swipe-02.mp3",
  brake: "es-sci-fi-games-ui-menu-very-short-close-02.mp3",
  pop: "es-menu-ui-select-notification-21.mp3",
  reward: "es-success-reward-bright-happy-twinkle-03.mp3",
  positive: "es-ui-positive-02.mp3",
  denied: "es-failure-access-denied-02.mp3",
  swipeUp: "es-sci-fi-games-ui-menu-very-short-open-04.mp3",
  glassy: "es-hi-tech-gui-glassy-blurry-tones-07.mp3",
  notify: "es-menu-ui-notification-01.mp3",
  countStart: "sfx-ui09.mp3",
  countEnd: "sfx-ui10.mp3",
  zero: "es-sci-fi-games-ui-menu-very-short-close-09.mp3",
  confirm: "es-select-confirm-neutral-short.mp3",
  tick: "sfx-ui01.mp3",
  strike: "sfx-ui07.mp3",
  key: "sfx-ui04.mp3",
  word: "sfx-ui08.mp3",
} as const;

export type Sfx = {
  at: number; // global frame
  file: string;
  vol?: number;
  skip?: number; // frames trimmed from the start of the file
  len?: number; // frames played
};

export type LocalSfx = [number, keyof typeof S, number?, number?, number?];

export const SfxTrack: React.FC<{ items: Sfx[] }> = ({ items }) => (
  <>
    {items.map((s, i) => (
      <Sequence key={i} from={Math.max(0, Math.round(s.at))} durationInFrames={s.len ?? 30} name={`sfx ${s.file}`} layout="none">
        <Audio src={staticFile(`sfx/${s.file}`)} volume={s.vol ?? 0.8} trimBefore={s.skip ?? 0} />
      </Sequence>
    ))}
  </>
);
