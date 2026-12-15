// The three scenes and every hidden difference: where it is, how generous the
// click radius is, and the label revealed when the player finds it.
import { paintHarbor } from './paint-harbor.js';
import { paintMarket } from './paint-market.js';
import { paintObservatory } from './paint-observatory.js';

export const SCENES = [
  {
    name: 'Harbor Dawn', time: 180, paint: paintHarbor,
    blurb: 'A sunrise harbor. Eight things changed overnight.',
    diffs: [
      { id: 'cloud', x: 208, y: 96, r: 36, label: 'A small cloud vanished' },
      { id: 'bird', x: 320, y: 88, r: 26, label: 'One gull flew away' },
      { id: 'lighthouse', x: 486, y: 216, r: 34, label: 'Lighthouse stripes turned teal' },
      { id: 'window', x: 92, y: 222, r: 24, label: 'A cottage window lit up' },
      { id: 'sail', x: 180, y: 282, r: 42, label: 'The big sail turned coral' },
      { id: 'crates', x: 63, y: 330, r: 38, label: 'An extra crate appeared' },
      { id: 'buoy', x: 332, y: 370, r: 28, label: 'The buoy band changed colour' },
      { id: 'flag', x: 534, y: 285, r: 28, label: 'The pier flag turned purple' },
    ],
  },
  {
    name: 'Night Market', time: 210, paint: paintMarket,
    blurb: 'Lanterns, stalls and shoppers. Ten swaps in the dark.',
    diffs: [
      { id: 'lantern', x: 140, y: 122, r: 30, label: 'A lantern turned teal' },
      { id: 'moonstar', x: 448, y: 84, r: 26, label: 'A star appeared by the moon' },
      { id: 'bulb', x: 252, y: 168, r: 30, label: 'A lantern went missing' },
      { id: 'sign', x: 300, y: 182, r: 28, label: 'The shop sign turned round' },
      { id: 'awning', x: 106, y: 212, r: 40, label: 'The fruit awning turned blue' },
      { id: 'fruit', x: 80, y: 238, r: 38, label: 'Oranges became green apples' },
      { id: 'jar', x: 441, y: 246, r: 32, label: 'The tall jar turned blue' },
      { id: 'banner', x: 289, y: 262, r: 28, label: 'A banner flag turned purple' },
      { id: 'flowers', x: 503, y: 224, r: 26, label: 'Window flowers turned pink' },
      { id: 'basket', x: 302, y: 390, r: 34, label: 'The bread basket vanished' },
    ],
  },
  {
    name: 'The Observatory', time: 240, paint: paintObservatory,
    blurb: 'Aurora over the snow. Twelve quiet changes.',
    diffs: [
      { id: 'constellation', x: 166, y: 66, r: 28, label: 'A constellation star went out' },
      { id: 'planet', x: 282, y: 98, r: 38, label: 'The planet ring turned teal' },
      { id: 'comet', x: 400, y: 68, r: 40, label: 'The shooting star vanished' },
      { id: 'smoke', x: 162, y: 168, r: 36, label: 'The chimney smoke stopped' },
      { id: 'dome', x: 449, y: 208, r: 36, label: 'The dome slit closed' },
      { id: 'telescope', x: 345, y: 208, r: 42, label: 'The telescope turned brass' },
      { id: 'cabinwindow', x: 150, y: 293, r: 26, label: 'A cabin window went dark' },
      { id: 'owl', x: 518, y: 236, r: 30, label: 'The owl flew off' },
      { id: 'pine', x: 84, y: 368, r: 36, label: 'A small pine vanished' },
      { id: 'snowman', x: 196, y: 366, r: 34, label: 'The snowman scarf turned teal' },
      { id: 'pathlantern', x: 302, y: 348, r: 28, label: 'The path lantern went out' },
      { id: 'signpost', x: 466, y: 359, r: 38, label: 'The signpost flipped around' },
    ],
  },
];
