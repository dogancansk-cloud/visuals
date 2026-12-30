// The two maps. One page load plays one map: ?h=no (Norway, Rv52 Hemsedal) or ?h=iz (Iceland, road 56 Vatnaleið). Without it the page shows the map choice.
import { Vector3 as V3 } from 'three';
const rgb = (r, g, b) => new V3(r / 255, g / 255, b / 255);

const NO = {
  id: 'no',
  dir: 'no/',
  LIMIT: 150, // seconds: a ride that takes longer ends unfinished
  START: 14,
  FINISH: 1056,
  JOINS: [466.6, 846.3],
  menu: [118, 0.9],
  view: [1100, 1100, 1000], // how far ahead the land beside the road is drawn; where it stops, the coarse far land lies in a trench
  exposure: 1,
  bloom: 0.035,
  knee: 0.86,
  grade: [1.07, 0.16, 0.2], // colour, contrast, dark corners
  // light and weather of the three parts; colours sampled from the videos
  PAL: [
    {
      top: rgb(150, 189, 228),
      mid: rgb(141, 181, 220),
      low: rgb(182, 204, 228),
      cloud: rgb(184, 206, 230),
      lit: rgb(214, 226, 240),
      shade: rgb(172, 191, 214),
      near: rgb(168, 191, 219),
      sun: new V3(0.45, 0.72, 0.28),
      cl: [0.165, 0.035, 0.05, 170],
      fog: 1 / 11000,
      drift: 0.16,
      hide: 1,
      flakes: 160,
      wind: 3,
    },
    {
      top: rgb(163, 185, 214),
      mid: rgb(172, 193, 220),
      low: rgb(182, 201, 225),
      cloud: rgb(178, 198, 224),
      lit: rgb(217, 230, 244),
      shade: rgb(168, 187, 213),
      near: rgb(160, 181, 208),
      sun: new V3(-0.25, 0.8, 0.3),
      cl: [0.9, 0.3, 0.15, 150],
      fog: 1 / 13000,
      drift: 0.42,
      hide: 0,
      flakes: 420,
      wind: 6,
    },
    {
      top: rgb(127, 153, 178),
      mid: rgb(130, 157, 182),
      low: rgb(134, 161, 186),
      cloud: rgb(130, 157, 182),
      lit: rgb(168, 190, 211),
      shade: rgb(144, 169, 194),
      near: rgb(138, 164, 190),
      sun: new V3(-0.15, 0.85, 0.35),
      cl: [0.9, 0.3, 0.05, 190],
      fog: 1 / 11000,
      drift: 1.0,
      hide: 0,
      flakes: 1500,
      wind: 12,
    },
  ],
  ASP: [
    [0.315, 0.372, 0.437],
    [0.33, 0.388, 0.452],
    [0.325, 0.4, 0.462],
  ],
  photos: ['photo_1680_500.jpg', 'photo_1685_1180.jpg', 'photo_1692_250.jpg'],
  photoLimit: [1851, 1330, 1538],
  // houses of each part: metres along the road, metres right of it, yard raised by, turn, width, depth, wall height, lights on
  HOUSES: [
    [
      [190, 52, -0.5, 0.5, 11, 6, 2.7, 1],
      [206, 60, -0.5, 0.5, 7, 5, 2.4, 0],
      [430, -50, 1.1, -0.2, 14, 5, 2.3, 0],
      [560, -26, 0, 0.15, 11, 6, 2.6, 1],
      [585, -36, 0, 0.1, 8, 5, 2.4, 0],
      [640, 24, 0, -0.2, 10, 6, 2.6, 0],
    ],
    [[720, -120, 0, 0.4, 9, 6, 2.5, 0]],
    [],
  ],
  // snow tongues - x: distance along the road, y: half length, z: side (-1 left, 1 right), w: reach in metres
  tongues: [
    [150, 9, 1, 1.9],
    [214, 10, -1, 2.3],
    [286, 9, 1, 2.2],
    [352, 11, -1, 2.7],
    [418, 10, 1, 2.4],
    [520, 12, -1, 3.0],
    [572, 11, 1, 2.6],
    [628, 12, -1, 2.6],
    [684, 12, 1, 3.0],
    [738, 11, -1, 3.1],
    [790, 12, 1, 2.8],
    [874, 12, -1, 3.3],
    [909, 11, 1, 2.7],
    [944, 12, -1, 2.9],
    [978, 11, 1, 3.2],
    [1010, 11, -1, 3.0],
    [1038, 9, 1, 2.4],
    [1085, 12, -1, 2.6],
  ],
  WARP: [null, null, { u0: 260, c: 2.9, w: 45 }],
  // the slope each part of the road is given (world.js): how steep (metres down in a metre of road), between which places, how wide the raised land is
  LIFT: [
    { net: 0.066, from: 14, to: 466.6, r0: 200, r1: 1700 },
    { net: 0.076, from: 466.6, to: 846.3, r0: 200, r1: 1700 },
    { net: 0.07, from: 846.3, to: 1056, r0: 200, r1: 1700 },
  ],
  // side wind 0..1 by place; the gusts themselves come and go in time
  wind: (s, sm) => {
    const w3 = sm(800, 880, s);
    return w3 + sm(480, 540, s) * (1 - w3) * 0.32;
  },
  windPush: [0.35, 1.9], // metres a second sideways on asphalt, on snow
  windDir: [0.987, 0.159], // the wind against the road: how much of it blows across (to the right) and how much along (from behind)
  snow: [0.5, 0.11, 0.03, 9], // blowing snow: how dense, how thick the layer (m), share of thin haze above it, how fast it flies (m/s)
  gustHud: (s) => s > 800,
  snowy: (s, sm) => 0.35 + 0.6 * sm(500, 1000, s),
  ghost: [0.12, 0.42, 1.9, 1], // the other rider’s jacket: colour, and how much of it
  cam: [0.17, 0.13, 55], // the camera: how far it may swing round him (radians), how much of that when he brakes or slides, the widest lens (degrees). The far land here only lies ahead
};

const IZ = {
  id: 'iz',
  lit: true,
  dir: 'iz/',
  LIMIT: 240,
  START: 14,
  FINISH: 1886,
  JOINS: [],
  menu: [64, 0.9],
  roadFile: 'webp', // one channel: how much snow lies on every 2 x 4 cm of the road, from the film
  view: [1700],
  exposure: 0.576,
  bloom: 0.05,
  knee: 0.9,
  grade: [1, 0, 0.07],
  ootf: -0.143, // see below, at h3
  // the colours only serve what is drawn over the finished picture (powder, flakes) and the sound; the light itself comes from the filmed sky
  PAL: [
    {
      top: rgb(96, 142, 196),
      mid: rgb(150, 178, 206),
      low: rgb(214, 208, 190),
      cloud: rgb(205, 200, 186),
      lit: rgb(226, 220, 204),
      shade: rgb(120, 150, 190),
      near: rgb(188, 196, 206),
      sun: new V3(0.159, 0.082, -0.984),
      cl: [0.2, 0.05, 0.05, 170],
      fog: 1 / 280000,
      drift: 1.0,
      hide: 0,
      flakes: 260,
      wind: 11,
    },
  ],
  ASP: [[0.36, 0.37, 0.39]],
  sunC: [4.5, 3.75, 1.9], // sunlight on snow that faces it squarely; scene units (flat open snow in the sun is about 0.5)
  skyC: [0.109, 0.2235, 0.362], // skylight on flat snow
  photos: [],
  HOUSES: [[]],
  tongues: [], // none made up: the snow on this road lies where the film shows it
  WARP: [null],
  LIFT: [
    {
      net: [
        [14, 0.068],
        [520, 0.06],
        [950, 0.082],
        [1400, 0.07],
        [1886, 0.084],
      ], // the filmed road climbs 18 m in its first 760 m; now all of it runs downhill, steeper in two places
      r0: 240,
      r1: 2600,
    },
  ],
  wind: (s, sm) => 0.55 + 0.25 * sm(250, 420, s) - 0.3 * sm(1180, 1300, s) + 0.5 * sm(1480, 1640, s),
  windPush: [0.5, 2.1],
  windDir: [0.375, 0.927], // the wind against the road: how much of it blows across (to the right) and how much along (from behind). On the film the streaks of powder run 20-25 degrees off the road's line
  snow: [0.62, 0.13, 0.012, 10],
  gustHud: () => true,
  snowy: () => 0.25,
  ghost: [0.12, 0.42, 1.9, 1],
  cam: [0.45, 0.36, 60],
};

// Iceland again: road 60 in the Westfjords, late in February. Hardly any snow on the land, thin powder on the tar and thick on its edges; the sea on the right.
// The land is the film itself (coast.js), so its colours are the day's own.
const H3 = {
  id: 'h3',
  lit: true,
  dir: 'h3/',
  LIMIT: 240,
  START: 14,
  FINISH: 1824,
  JOINS: [],
  menu: [1330, 0.9],
  roadFile: 'webp',
  view: [1000],
  far: 24000,
  exposure: 0.576,
  bloom: 0.03,
  knee: 0.9,
  grade: [1, 0, 0.07],
  ootf: -0.143, // with the exposure: exactly how the phone turns this film's light into the picture on an ordinary screen (measured on six frames of both films, within 1 %)
  PAL: [
    {
      top: rgb(120, 160, 205),
      mid: rgb(160, 182, 206),
      low: rgb(178, 194, 208),
      cloud: rgb(200, 206, 212),
      lit: rgb(236, 236, 226),
      shade: rgb(140, 160, 185),
      near: rgb(208, 212, 212),
      sun: new V3(0.94, 0.215, 0.266),
      cl: [0.2, 0.05, 0.05, 170],
      fog: 1 / 60000,
      drift: 0.3,
      hide: 0,
      flakes: 40,
      wind: 5,
    },
  ],
  ASP: [[0.36, 0.37, 0.39]],
  sunC: [3.0, 2.9, 2.05],
  skyC: [0.36, 0.42, 0.42],
  photos: [],
  HOUSES: [[]],
  // powder the wind has laid across the lanes. The film has thin streaks only, and one clean wheel track from end to end: without these nobody would have to steer
  tongues: [
    [120, 10, 1, 3.3],
    [196, 11, -1, 3.2],
    [262, 10, 1, 3.6],
    [345, 12, -1, 3.6],
    [398, 10, 1, 3.2],
    [470, 12, 1, 3.9],
    [540, 11, -1, 3.7],
    [596, 10, 1, 3.4],
    [668, 13, -1, 4.2],
    [742, 11, 1, 3.8],
    [800, 11, -1, 3.5],
    [866, 12, 1, 4.1],
    [938, 12, -1, 4.0],
    [1000, 10, 1, 3.5],
    [1066, 12, -1, 4.1],
    [1130, 11, 1, 3.9],
    [1205, 12, -1, 4.2],
    [1262, 10, 1, 3.7],
    [1338, 12, -1, 4.0],
    [1404, 11, 1, 4.0],
    [1476, 12, 1, 3.7],
    [1540, 12, -1, 4.2],
    [1612, 11, 1, 4.0],
    [1680, 12, -1, 4.0],
    [1746, 11, 1, 3.9],
    [1786, 9, -1, 3.2],
  ],
  WARP: [null],
  LIFT: [
    {
      net: [
        [14, 0.072],
        [600, 0.062],
        [1150, 0.082],
        [1824, 0.07],
      ], // the filmed road climbs from 20 to 39 m above the sea; now it comes down to there from about 165 m. The shore keeps its place
      r0: 330,
      r1: 2400,
      sea: [2.5, 15],
    },
  ],
  wind: (s, sm) => 0.12 + 0.3 * sm(420, 620, s) - 0.15 * sm(1250, 1500, s),
  windPush: [0.3, 1.3],
  windDir: [0.45, 0.893],
  snow: [0.5, 0.08, 0.01, 7],
  gustHud: () => false,
  snowy: () => 0.06,
  ghost: [0.12, 0.42, 1.9, 1],
  cam: [0.45, 0.36, 60],
};

// Norway, Fv50 above Vassbygdevatnet (Aurland): the real road, 6.9 km down through four hairpins and five tunnels (fv.js)
const FV = {
  id: 'fv',
  dir: 'fv/',
  LIMIT: 600,
  START: 116,
  FINISH: 7040,
  JOINS: [],
  menu: [4640, 0.6],
  view: [1],
  far: 30000,
  exposure: 1,
  bloom: 0.045,
  knee: 0.82,
  grade: [1.04, 0.14, 0.22],
  // a bright overcast day at the end of March, blue between the clouds; colours from the road authority's pictures
  PAL: [
    {
      top: rgb(132, 170, 214),
      mid: rgb(186, 205, 228),
      low: rgb(226, 231, 236),
      cloud: rgb(238, 240, 242),
      lit: rgb(236, 238, 240),
      shade: rgb(176, 188, 204),
      near: rgb(196, 202, 210),
      sun: new V3(0.35, 0.8, -0.3),
      cl: [0.74, 0.3, 0.16, 150],
      fog: 1 / 26000,
      drift: 0,
      hide: 0,
      flakes: 0,
      wind: 2,
    },
  ],
  ASP: [[0.31, 0.315, 0.325]],
  photos: [],
  HOUSES: [[]],
  tongues: [],
  WARP: [null],
  wind: () => 0,
  windPush: [0, 0],
  windDir: [0.987, 0.159],
  snow: [0, 0.1, 0, 5],
  gustHud: () => false,
  snowy: () => 0,
  ghost: [0.12, 0.42, 1.9, 1],
  cam: [0.8, 0.4, 60],
  ghostRate: 5, // a ride here takes five to ten minutes: noted five times a second it is as small as a minute on the other maps noted ten times
  hold: [8.4, 3.0], // metres a second squared the wheels hold sideways in a bend: on dry tar, on ice (game.js)
  // what the display calls the place: from each of these metres on, the name under it (A to E are the tunnels)
  placeAt: [0, 105, 2369, 2625, 3226, 4564, 4662, 4926, 5170, 5574, 6319, 7001],
  placeName: 'fvA fv0 fvB fv1 fvC fv1 fvD fv1 fvB fv2 fvE fv3'.split(' '),
  place: (s) => {
    let k = 0;
    while (k < FV.placeAt.length - 1 && s >= FV.placeAt[k + 1]) k++;
    return FV.placeName[k];
  },
};

export const MAPS = { no: NO, iz: IZ, h3: H3, fv: FV };
const CLOSED = ['fv'], // being rebuilt: not offered, and its address leads to the map choice (&yapim opens it all the same). The same list stands in build.mjs
  ask = new URLSearchParams(location.search);
export const CHOICE = CLOSED.includes(ask.get('h')) && !ask.has('yapim') ? null : ask.get('h'); // null: nothing chosen yet
export const M = MAPS[CHOICE] || NO;
export const LIT = !!M.lit, // drawn in light from the start, under a filmed sky (both Icelandic maps)
  IS_IZ = M.id === 'iz',
  IS_H3 = M.id === 'h3',
  IS_FV = M.id === 'fv';
