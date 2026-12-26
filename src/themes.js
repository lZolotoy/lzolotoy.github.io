// Atmosphere of every world: sky, horizon, small flying details. The sound of each theme lives in sound.js under the same name.
import { MOODS, mood } from './sky.js';

/*
 * entry   – what is seen through the monitor
 * moods   – skies for the islands, in turn
 * kinds   – islands that need their own light
 * gate    – sky at the end of the route
 * pillars – horizon: rocks, blocks, racks or green
 * fly     – what flies around: cards, invaders, packets, bubbles
 */
export const THEMES = {
  arcade: {
    pillars: 'blocks', fly: ['cards', 'invaders'],
    entry: mood({ top: '#1C1062', mid: '#8A3BD0', hor: '#FF7DB4', sun: '#FFC08A', cl: '#F0A2E4', cs: '#40259A', hs: '#C3A8FF', hg: '#B8559F', dir: [-0.7, 0.42, 0.75], k: 2.7, h: 1.4, stars: 0.6, fog: 0.0018, grid: 1, gc: '#7FF0FF' }),
    moods: [
      mood({ top: '#20125F', mid: '#8242C4', hor: '#FF86AE', sun: '#FFC2A3', cl: '#EFA0D8', cs: '#46299A', hs: '#B59CFF', hg: '#C76C9A', dir: [0.85, 0.36, 0.35], k: 2.7, h: 1.35, stars: 0.7, fog: 0.0024, grid: 1, gc: '#7FF0FF' }),
      mood({ top: '#3A2796', mid: '#E0527F', hor: '#FFBE5C', sun: '#FFC36B', cl: '#FFCB98', cs: '#8E3B86', hs: '#FFC6A0', hg: '#B96A74', dir: [-0.75, 0.42, 0.7], k: 3.1, h: 1.5, stars: 0.25, fog: 0.0023, grid: 1, gc: '#FFE27A' })
    ],
    gate: mood({ top: '#0D0736', mid: '#43208F', hor: '#F0609E', sun: '#FFB0C8', cl: '#B56BD0', cs: '#241460', hs: '#A98CFF', hg: '#8A3C86', dir: [0.4, 0.5, 0.8], k: 2.3, h: 1.35, stars: 1.2, fog: 0.0021, grid: 1, gc: '#6FE3FF' })
  },
  circuit: {
    pillars: 'racks', fly: ['packets'],
    entry: mood({ top: '#063A78', mid: '#1E8CC8', hor: '#B4F1EC', sun: '#F2FFFB', cl: '#E9FBFF', cs: '#3D86BE', hs: '#CDEFFF', hg: '#9CC6C8', dir: [-0.75, 0.5, 0.75], k: 2.8, h: 1.45, stars: 0.1, fog: 0.0017, grid: 0.6, gc: '#35D6D0' }),
    moods: [
      mood({ top: '#0A4C9C', mid: '#2E9CD6', hor: '#C6F4EA', sun: '#FFF6DC', cl: '#F1FDFF', cs: '#4C8FC6', hs: '#D2EFFF', hg: '#BFD8C8', dir: [-0.75, 0.5, 0.75], k: 2.8, h: 1.45, stars: 0, fog: 0.0018, grid: 0.6, gc: '#27CFC6' }),
      mood({ top: '#041A33', mid: '#0A4560', hor: '#2F9C98', sun: '#D6FFE9', cl: '#8FE0D2', cs: '#0A3049', hs: '#8DE6E0', hg: '#2E7180', dir: [0.55, 0.6, 0.6], k: 2.6, h: 1.5, stars: 0.9, fog: 0.0024, aur: 1, grid: 0.6, gc: '#5CF2C8' })
    ],
    gate: mood({ top: '#030F2A', mid: '#0B3566', hor: '#3FA5C4', sun: '#CFF2FF', cl: '#6FB4DC', cs: '#0A2348', hs: '#8CC8F0', hg: '#2C5C80', dir: [0.4, 0.5, 0.8], k: 2.3, h: 1.4, stars: 1.1, fog: 0.0021, grid: 0.9, gc: '#4CF0E0' })
  },
  breeze: {
    pillars: 'green', fly: ['bubbles'],
    entry: mood({ top: '#36A9D6', mid: '#7FE3CB', hor: '#DDF9D2', sun: '#FFF3D0', cl: '#FFFFFF', cs: '#A6D3DC', hs: '#E2FFF6', hg: '#CFE3B4', dir: [-0.6, 0.65, 0.7], k: 3, h: 1.55, stars: 0, fog: 0.0016 }),
    moods: [
      mood({ top: '#2AA0D2', mid: '#74DDCB', hor: '#D6F8D6', sun: '#FFF6DC', cl: '#FFFFFF', cs: '#9FD0DE', hs: '#DCFBF4', hg: '#BFDDA6', dir: [0.5, 0.8, 0.6], k: 3, h: 1.6, stars: 0, fog: 0.0018 }),
      mood({ top: '#3F9EDC', mid: '#A5E2D6', hor: '#FFE3B0', sun: '#FFE3A8', cl: '#FFF1E2', cs: '#A9C4D6', hs: '#F2F6E6', hg: '#E3BE9C', dir: [-0.75, 0.46, 0.7], k: 3, h: 1.5, stars: 0, fog: 0.0019 })
    ],
    kinds: { cinema: mood({ top: '#241C62', mid: '#6F5BB8', hor: '#F2A6B4', sun: '#F0CCE0', cl: '#C9AEE8', cs: '#3D347F', hs: '#A5A0F0', hg: '#7A5C9C', dir: [-0.6, 0.5, 0.45], k: 1.9, h: 1.2, stars: 0.8, fog: 0.0022 }) },
    gate: mood({ top: '#2C6FB4', mid: '#7CC7D2', hor: '#FFD0B0', sun: '#FFDDB0', cl: '#FFEFE4', cs: '#7FA6C4', hs: '#DFF2F6', hg: '#C79AA6', dir: [0.4, 0.45, 0.8], k: 2.7, h: 1.45, stars: 0.4, fog: 0.0019 })
  },
  // free themes for worlds added later
  polar: { pillars: 'rocks', fly: ['packets', 'cards'], entry: MOODS.aurora, moods: [MOODS.aurora, MOODS.night], gate: MOODS.space },
  sunset: { pillars: 'rocks', fly: ['cards'], entry: MOODS.sunrise, moods: [MOODS.sunrise, MOODS.dusk], gate: MOODS.dawn },
  // Skills, About, Contact
  info: { pillars: 'rocks', fly: ['cards'], entry: MOODS.entrance, moods: [MOODS.dusk, MOODS.morning], kinds: { archive: MOODS.morning, skills: MOODS.space, library: MOODS.dusk }, gate: MOODS.dawn }
};
