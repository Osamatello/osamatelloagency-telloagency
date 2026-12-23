'use client';

import { useEffect, useRef, useState } from 'react';
import { HeroEnvironment } from '@/components/site/HeroEnvironment';
import { layoutBox } from './Choreography';

/**
 * The homepage background: one population of lit 3D blocks that is rebuilt
 * into a new structure for every section, driven by the scroll position.
 *
 *   zigzag (opening) → the hero's headline word → an integration ring → a skyline →
 *   chaos sorted into a lattice → a double helix → a calm floor → the
 *   DAMASAVERO mark
 *
 * Blocks part around every `[data-clear]` element, so there is always clean
 * ground behind the text, with a lit edge where the opening begins.
 *
 * Raw WebGL2 with one instanced draw call, no library. Every formation is a
 * list of positions and sizes; the vertex shader moves each block between two
 * of them with its own delay, arc and tumble. Sections opt in through
 * `data-visual-state`. Without WebGL2 the original 2D canvas is used.
 */

/** The official mark sampled to 40×40: 1 = white, 2 = green. */
const MARK = [
  '1111111111111111111111111110000000000000',
  '1111111111111111111111111111110000000000',
  '1111111111111111111111111111111100000000',
  '1111111111111111111111111111111110000000',
  '1111000000000000000000000011111111000000',
  '1111000000000000000000000000011111100000',
  '1111000000000000000000000000001111110000',
  '1111000000000000000000000000000011111000',
  '1111000000000000000000000000000001111100',
  '1111000000000000000000000000000001111100',
  '1111000000000000000000000000000000111110',
  '1111000000000000000000000000000000011110',
  '1111000000011111111111111111100000001110',
  '1111000000011111111111111111111100000111',
  '1111000000011111111111111111111110000011',
  '1111000000011111111111111111111111000011',
  '1111000000011110000000000000111111100001',
  '1111000000011110000000000000001111100001',
  '1111000000011110000000000000000111110001',
  '1111000000011111000000000000000000110000',
  '1111000000011111110000000000000000010000',
  '1111000000011111111000000000000000000000',
  '1111000000000111111110000000000000000000',
  '1111000000000011111111100000000000000000',
  '1111000000000000111111110000000000000000',
  '1111000000000000001111111100000000000000',
  '1111000000000000000111111111000000000000',
  '1111000000000000000001111111100000000000',
  '1111000000000000000000011111111000000000',
  '1111000000000000000000001111111110000000',
  '1111000000000000000000000011111111000000',
  '1111111111111111100000000000111111220000',
  '1111111111111110000000000000011112222200',
  '1111111111111100000000000000000122222200',
  '1111111111110000000000000000000222222000',
  '0000000000000000000000000000022222220000',
  '0000000000000000222222222222222222200000',
  '0000000000000002222222222222222222000000',
  '0000000000000222222222222222222220000000',
  '0000000000002222222222222222220000000000',
];

/** Most openings on screen at once. */
const MAX_CLEAR = 18;

const VERT = `#version 300 es
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNormal;
layout(location=2) in vec3 iPosA;
layout(location=3) in vec3 iSizeA;
layout(location=4) in vec3 iPosB;
layout(location=5) in vec3 iSizeB;
layout(location=6) in vec4 iSeed;
layout(location=7) in vec2 iTone;
uniform float uMix, uArc, uJitter, uTime, uAspect, uMotion;
uniform vec4 uCenterA, uCenterB;   // xyz + scale
uniform vec4 uTurnA, uTurnB;       // rotY, rotX, wave, looseness
uniform vec4 uClear[${MAX_CLEAR}];  // centre xy, half size xy, on the z = 0 plane
uniform float uOpen[${MAX_CLEAR}];
uniform int uClearCount;
out vec3 vNormal; out vec3 vWorld; out float vTone; out float vHeat;
mat3 rotY(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}
mat3 rotX(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
mat3 rotZ(float a){float c=cos(a),s=sin(a);return mat3(c,s,0.,-s,c,0.,0.,0.,1.);}
vec3 place(vec3 p, vec4 centre, vec4 turn, mat3 m){
  p.y += sin(p.x*.9+uTime*.9)*cos(p.z*.7+uTime*.6)*turn.z;
  return m*p*centre.w+centre.xyz;
}
void main(){
  float t = clamp(uMix*1.7-iSeed.x*.7,0.,1.);
  t = t*t*(3.-2.*t);
  float arc = sin(t*3.14159);
  mat3 ma = rotX(uTurnA.y)*rotY(uTurnA.x), mb = rotX(uTurnB.y)*rotY(uTurnB.x);
  vec3 p = mix(place(iPosA,uCenterA,uTurnA,ma), place(iPosB,uCenterB,uTurnB,mb), t);
  p += (iSeed.yzw-.5)*vec3(5.,3.6,5.)*arc*uArc;
  float loose = mix(uTurnA.w,uTurnB.w,t);
  p += vec3(sin(uTime*.5+iSeed.y*40.),cos(uTime*.42+iSeed.z*40.),sin(uTime*.37+iSeed.w*40.))*(.012*uJitter+loose*.32)*uMotion;
  // Where this block appears on screen, against each piece of text.
  float persp = 10./max(10.-p.z,1.);
  vec2 seen = p.xy*persp;
  float keep = 1., edge = 0.;
  for (int i=0;i<uClearCount;i++){
    vec2 q = seen-uClear[i].xy, d = abs(q)-uClear[i].zw;
    float sd = length(max(d,0.))+min(max(d.x,d.y),0.);
    float jag = sd+(iSeed.w-.5)*.22;
    keep *= 1.-uOpen[i]*(1.-smoothstep(-.06,.3,jag));
    float band = uOpen[i]*exp(-pow((jag-.34)*4.2,2.));
    edge = max(edge,band);
    vec2 n = d.x>d.y ? vec2(sign(q.x),0.) : vec2(0.,sign(q.y));
    p.xy += n*band*.16/persp;
  }
  float spin = (arc*5.*uArc+loose*(3.+uTime*.25))*(iSeed.y-.5)*2.;
  mat3 own = rotZ(spin)*rotX(spin*.7);
  vec3 size = mix(iSizeA*uCenterA.w,iSizeB*uCenterB.w,t)*keep;
  // Blend the two frames and re-square them so faces stay flat mid-flight.
  vec3 x = normalize(mix(ma[0],mb[0],t)+vec3(1e-4)), y = normalize(mix(ma[1],mb[1],t)+vec3(0.,1e-4,0.));
  vec3 z = normalize(cross(x,y)); y = cross(z,x);
  mat3 basis = mat3(x,y,z)*own;
  vec3 world = p+basis*(aPos*size);
  vNormal = basis*aNormal; vWorld = world; vTone = iTone.x; vHeat = arc*.6+edge*.75+iTone.y*(.5+.5*sin(uTime*1.6+iSeed.x*50.));
  float d = 10.-world.z;
  gl_Position = vec4(world.x*2./uAspect, world.y*2., (d-1.)*1.02-.4, d);
}`;

const FRAG = `#version 300 es
precision highp float;
in vec3 vNormal; in vec3 vWorld; in float vTone; in float vHeat;
uniform float uLight, uTint;
uniform vec3 uLamp;
out vec4 color;
const vec3 GROUND = vec3(.062,.079,.071);
void main(){
  vec3 n = normalize(vNormal), v = normalize(vec3(0.,0.,10.)-vWorld);
  vec3 l = normalize(vec3(-.45,.75,.7));
  vec3 toLamp = uLamp-vWorld;
  float lamp = 1./(1.+dot(toLamp,toLamp)*.35);
  vec3 ivory = vec3(.93,.92,.87), mint = vec3(.40,.71,.56), forest = vec3(.13,.31,.23);
  vec3 base = vTone<.5 ? mix(forest,mint,vTone*2.) : mix(mint,ivory,vTone*2.-1.);
  // Away from the mark the blocks go deep green, so type stays readable on top.
  base = mix(base, mix(forest*.75, mint, smoothstep(.93,1.,vTone)*.9+step(vTone,.5)*.35), uTint);
  float diff = max(dot(n,l),0.);
  float spec = pow(max(dot(reflect(-l,n),v),0.),28.);
  float rim = pow(1.-max(dot(n,v),0.),3.);
  vec3 c = base*(.17+diff*.85)+spec*.4+rim*mint*.28;
  c += mint*lamp*max(dot(n,normalize(toLamp)),0.)*1.5;
  c += mint*vHeat*.42;
  float depth = clamp((-vWorld.z-1.)*.085,0.,.88);
  c = mix(c,GROUND,depth);
  color = vec4(mix(GROUND,c,uLight),1.);
}`;

type Formation = {
  pos: Float32Array;
  size: Float32Array;
  centre: [number, number, number, number];
  /** base rotY, base rotX, wave height, looseness */
  turn: [number, number, number, number];
  /** constant rotation speed, and how far it sways instead of turning */
  spin: number;
  sway: number;
  light: number;
  /** The mark and the opening keep the brand's ivory; everything else is green. */
  isMark?: boolean;
  /** Headline words travel with the hero. */
  isWord?: boolean;
};

/**
 * Turns one headline word into blocks. The word is drawn with the page's own
 * font as large as its line allows, so short words tower and long ones run the
 * full width, then sampled on a grid fine enough to use every block.
 */
function buildWord(word: string, line: HTMLElement, n: number, width: number, height: number): Formation {
  const style = getComputedStyle(line), box = layoutBox(line);
  const rtl = style.direction === 'rtl';
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d', { willReadFrequently: true })!;
  context.font = `700 100px ${style.fontFamily}`;
  const probe = context.measureText(word);
  const tall = (probe.actualBoundingBoxAscent + probe.actualBoundingBoxDescent) / 100;
  const px = Math.min((box.width * 0.985) / (probe.width / 100), (box.height * 0.96) / tall);
  const font = `700 ${px}px ${style.fontFamily}`;
  context.font = font;
  const w = Math.ceil(context.measureText(word).width) + 8, h = Math.ceil(px * 1.7);
  canvas.width = w; canvas.height = h;
  context.font = font;
  context.direction = rtl ? 'rtl' : 'ltr';
  context.textAlign = 'left';
  context.textBaseline = 'alphabetic';
  context.fillText(word, 4, px * 1.15);
  const ink = context.getImageData(0, 0, w, h).data;
  const sample = (cell: number) => {
    const out: [number, number][] = [];
    for (let x = cell / 2; x < w; x += cell)
      for (let y = cell / 2; y < h; y += cell) if (ink[(Math.floor(y) * w + Math.floor(x)) * 4 + 3] > 120) out.push([x, y]);
    return out;
  };
  // Two layers deep: the finest grid that still leaves no block without a cell.
  let cell = px / 9, cells = sample(cell);
  for (let k = 0; k < 24 && cells.length < n / 2; k++) { cell *= 0.94; cells = sample(cell); }
  const deep = Math.max(2, Math.ceil(n / Math.max(cells.length, 1)));
  const unit = 10 / height, size = cell * unit;
  let top = h, bottom = 0;
  for (const [, y] of cells) { top = Math.min(top, y); bottom = Math.max(bottom, y); }
  const pos = new Float32Array(n * 3), dims = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const c = cells[Math.floor((i * cells.length * deep) / n / deep) % cells.length] ?? [w / 2, h / 2];
    const layer = i % deep;
    pos.set([(c[0] - w / 2) * unit, ((top + bottom) / 2 - c[1]) * unit, -layer * size * 1.5], i * 3);
    dims.set([size * 0.93, size * 0.93, size * 1.45], i * 3);
  }
  const left = rtl ? box.left + box.width - w : box.left;
  const centreY = box.top + box.height / 2;
  return {
    pos, size: dims,
    centre: [(left + w / 2 - width / 2) * unit, (height / 2 - centreY) * unit, 0, 1],
    turn: [0, 0.05, 0, 0], spin: 0, sway: 0.07, light: 1.22, isMark: true, isWord: true,
  };
}

const rand = (seed: number) => {
  const v = Math.sin(seed * 91.713) * 43758.5453;
  return v - Math.floor(v);
};
const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const ease = (v: number) => v * v * (3 - 2 * v);

/** Marks sit on white (1) or green (2) cells; the tone has to follow the cell. */
function markCells() {
  const cells: { x: number; y: number; green: boolean }[] = [];
  MARK.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) if (row[c] !== '0') cells.push({ x: c - 19.5, y: 19.5 - r, green: row[c] === '2' });
  });
  return cells;
}

function buildFormations(layers: number, aspect: number, rtl: boolean) {
  const cells = markCells();
  const n = cells.length * layers;
  const compact = aspect < 0.8;
  const W = 10 * aspect; // visible width in world units at z = 0
  const side = rtl ? -1 : 1;

  const make = (
    at: (i: number, a: number, b: number, c: number) => [number, number, number, number, number, number],
    rest: Omit<Formation, 'pos' | 'size'>
  ): Formation => {
    const pos = new Float32Array(n * 3), size = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const v = at(i, rand(i + 1), rand(i + 7001), rand(i + 13007));
      pos.set([v[0], v[1], v[2]], i * 3);
      size.set([v[3], v[4], v[5]], i * 3);
    }
    return { pos, size, ...rest };
  };

  // 0. The opening: the site's own zigzag, now a ribbon with depth.
  const zigzag = () => make((i, a, b, c) => {
    const s = i / n;
    const wave = (s * (compact ? 2.35 : 3.2)) % 1;
    const z = 1 - 4 * Math.abs(wave - 0.5);
    const k = 0.05 + c * c * 0.2;
    const x = compact ? z * W * 0.34 : (s - 0.5) * W * 1.04;
    const y = compact ? (0.5 - s) * 9 : z * 2.9;
    return [x + (a - 0.5) * 0.9, y + (b - 0.5) * 0.9, (c - 0.5) * 3, k * (a > 0.7 ? 2.4 : 1), k, k];
  }, { centre: [0, 0, 0, 1], turn: [0, 0, 0, 0.35], spin: 0, sway: 0.08, light: 0.9, isMark: true });

  // 1 & 7. The mark, extruded.
  const u = 1 / 40;
  const markAt = (i: number): [number, number, number, number, number, number] => {
    const cell = cells[Math.floor(i / layers)];
    const layer = i % layers;
    return [cell.x * u, cell.y * u, (layer - (layers - 1) / 2) * u * 1.6 + (cell.green ? u * 2.4 : 0), u * 0.9, u * 0.9, u * 1.45];
  };
  const finale = () => make(markAt, {
    centre: [0, compact ? 2 : 1.75, 0, compact ? 2.9 : 3.9],
    turn: [0, 0.06, 0, 0], spin: 0, sway: 0.5, light: 1, isMark: true,
  });

  // 2. One ecosystem: a ring with a second, crossed orbit of small blocks.
  const ring = () => make((i, a, b, c) => {
    const th = a * Math.PI * 2;
    if (i % 4 === 0) {
      const r = 1.28 + (b - 0.5) * 0.04;
      return [Math.cos(th) * r, Math.sin(th) * r * 0.42, Math.sin(th) * r, 0.018, 0.018, 0.018];
    }
    const tube = b * Math.PI * 2, r = 1 + Math.cos(tube) * 0.1;
    const k = 0.018 + c * c * 0.04;
    return [Math.cos(th) * r, Math.sin(tube) * 0.1, Math.sin(th) * r, k * 1.7, k, k];
  }, { centre: [0, 0.1, -7.5, compact ? 4 : Math.min(8.6, W * 0.55)], turn: [0, 0.5, 0, 0], spin: 0.16, sway: 0, light: compact ? 0.6 : 0.85 });

  // 3. A skyline, with one tower that needs no caption in Dubai.
  const spire = Math.floor(n * 0.16);
  const skyline = () => make((i, a, b, c) => {
    if (i < spire) {
      const s = i / spire;
      const r = 0.62 * Math.pow(1 - s, 1.25) + 0.02;
      const th = (i % 3) * ((Math.PI * 2) / 3) + 0.5;
      const step = Math.floor(s * 26) / 26;
      return [Math.cos(th) * r * 0.62, step * 7.2, Math.sin(th) * r * 0.62, Math.max(0.05, r * 0.72), 0.27, Math.max(0.05, r * 0.72)];
    }
    const gx = (a - 0.5) * 26, gz = -b * 15 + 3.2;
    const x = Math.round(gx / 0.52) * 0.52, z = Math.round(gz / 0.52) * 0.52;
    const near = Math.exp(-(x * x + z * z) * 0.035);
    const h = 0.12 + rand(x * 3.1 + z * 7.7 + 50) * (0.7 + near * 2.4);
    if (i % 5 === 0) return [x, h + 0.25 + c * 2.6, z, 0.035, 0.035, 0.035];
    return [x, h * c, z, 0.36, Math.max(0.06, h * 0.32), 0.36];
  }, { centre: [compact ? 0 : side * W * 0.2, -4.9, -2.6, 1], turn: [0.35, 0.16, 0, 0], spin: 0, sway: 0.16, light: compact ? 0.6 : 0.8 });

  // 4. The shift: scattered on one side, an exact lattice on the other.
  const half = Math.floor(n * 0.42);
  const g = Math.ceil(Math.cbrt((n - half) / 2.4));
  const shift = () => make((i, a, b, c) => {
    if (i < half) {
      const k = 0.05 + c * 0.16;
      return [-side * (0.12 + a * 0.44) * W, (b - 0.5) * 9.5, (c - 0.5) * 6 - 1, k * 1.6, k, k * 0.7];
    }
    const j = i - half;
    const cx = j % g, cy = Math.floor(j / g) % Math.ceil(g * 1.6), cz = Math.floor(j / (g * Math.ceil(g * 1.6)));
    return [side * W * 0.27 + (cx - g / 2) * 0.4, (cy - g * 0.8) * 0.4, cz * 0.4 - 3, 0.13, 0.13, 0.13];
  }, { centre: [0, 0, -2.5, 1.15], turn: [0, 0, 0, 0.12], spin: 0, sway: 0.05, light: compact ? 0.5 : 0.62 });

  // 5. Work in motion: a double helix running the width of the page.
  const helix = () => make((i, a, b, c) => {
    const x = (a - 0.5) * (compact ? 14 : W * 1.3);
    if (i % 9 === 0) {
      const th = Math.round(x / 0.6) * 0.6 * 0.95, f = b * 2 - 1;
      return [Math.round(x / 0.6) * 0.6, Math.cos(th) * 1.75 * f, Math.sin(th) * 1.75 * f, 0.05, 0.05, 0.05];
    }
    const th = x * 0.95 + (i % 2) * Math.PI;
    const k = 0.06 + c * 0.1;
    return [x, Math.cos(th) * 1.75 + (b - 0.5) * 0.3, Math.sin(th) * 1.75 + (c - 0.5) * 0.3, k * 1.9, k, k];
  }, { centre: [0, -0.4, -2, 1], turn: [0, 0.2, 0, 0], spin: 0, sway: 0.2, light: compact ? 0.5 : 0.8 });

  // 6. Settled: a quiet floor that breathes.
  const cols = Math.ceil(Math.sqrt(n * 1.9));
  const floor = () => make((i, a, b, c) => {
    const x = (i % cols) - cols / 2, z = Math.floor(i / cols);
    return [x * 0.36, 0, 3.2 - z * 0.36, 0.27, 0.07 + c * 0.22, 0.27];
  }, { centre: [0, -3.9, -1, 1], turn: [0, 0.12, 0.32, 0], spin: 0, sway: 0.05, light: compact ? 0.6 : 0.8 });

  const seed = new Float32Array(n * 4), tone = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    seed.set([rand(i + 31), rand(i + 577), rand(i + 1301), rand(i + 2203)], i * 4);
    const cell = cells[Math.floor(i / layers)];
    tone.set([cell.green ? 0.44 : 0.86 + rand(i + 91) * 0.14, i % 13 === 0 ? 1 : 0], i * 2);
  }
  return { n, seed, tone, ...lazy() };

  /** Each formation is built on first use, so startup only pays for the opening. */
  function lazy() {
    const kinds = { zigzag, ring, skyline, shift, helix, floor, finale };
    const order: (keyof typeof kinds)[] = ['ring', 'ring', 'skyline', 'shift', 'helix', 'floor', 'floor', 'finale'];
    const built: Partial<Record<keyof typeof kinds, Formation>> = {};
    const get = (kind: keyof typeof kinds) => (built[kind] ??= kinds[kind]());
    return { get, stage: (i: number) => get(order[i] ?? 'finale') };
  }
}

/** The three pictures of the opening job, drawn flat; `accent` parts come out green. */
const SCENES: Record<string, (c: CanvasRenderingContext2D, accent: () => void) => void> = {
  // A chat bubble with two lines of text in it.
  message: (c, accent) => {
    c.beginPath(); c.roundRect(20, 20, 360, 210, 46); c.fill();
    c.beginPath(); c.moveTo(70, 215); c.lineTo(70, 290); c.lineTo(150, 215); c.fill();
    accent();
    c.fillRect(75, 82, 250, 28); c.fillRect(75, 142, 160, 28);
  },
  // A month sheet with one slot taken.
  calendar: (c, accent) => {
    c.fillRect(30, 40, 340, 52); c.fillRect(92, 12, 26, 44); c.fillRect(282, 12, 26, 44);
    for (let row = 0; row < 3; row++) for (let col = 0; col < 5; col++) if (!(row === 1 && col === 3)) c.fillRect(30 + col * 70, 112 + row * 62, 52, 44);
    accent();
    c.fillRect(232, 166, 68, 60);
  },
  // Done.
  check: (c, accent) => {
    c.lineWidth = 26; c.beginPath(); c.arc(200, 155, 128, 0, Math.PI * 2); c.stroke();
    accent();
    c.lineWidth = 40; c.lineJoin = 'miter'; c.beginPath(); c.moveTo(136, 158); c.lineTo(184, 206); c.lineTo(268, 108); c.stroke();
  },
};

/** Builds one job picture in the middle of the first screen. */
function buildScene(name: string, tone: Float32Array, n: number, width: number, height: number): Formation {
  const canvas = document.createElement('canvas');
  canvas.width = 400; canvas.height = 310;
  const c = canvas.getContext('2d', { willReadFrequently: true })!;
  c.fillStyle = c.strokeStyle = '#f00';
  SCENES[name](c, () => { c.fillStyle = c.strokeStyle = '#0f0'; });
  const data = c.getImageData(0, 0, 400, 310).data;
  const cellsAt = (cell: number) => {
    const plain: [number, number][] = [], accent: [number, number][] = [];
    for (let y = cell / 2; y < 310; y += cell)
      for (let x = cell / 2; x < 400; x += cell) {
        const k = (Math.floor(y) * 400 + Math.floor(x)) * 4;
        if (data[k + 3] > 120) (data[k + 1] > data[k] ? accent : plain).push([x, y]);
      }
    return { plain, accent };
  };
  let cell = 14, cells = cellsAt(cell);
  while (cell > 4 && cells.plain.length < n / 2.6) { cell *= 0.95; cells = cellsAt(cell); }
  // Green blocks take the green parts, so the colour lands where it means something.
  const greens: number[] = [], others: number[] = [];
  for (let i = 0; i < n; i++) (tone[i * 2] < 0.5 ? greens : others).push(i);
  const unit = 10 / height, scale = Math.min((width * 0.8) / 400, (height * 0.5) / 310) * unit, size = cell * scale;
  const pos = new Float32Array(n * 3), dims = new Float32Array(n * 3);
  const lay = (blocks: number[], spots: [number, number][], lift: number) => blocks.forEach((i, k) => {
    const at = Math.floor((k * spots.length) / blocks.length), spot = spots[at];
    const layer = k - Math.ceil((at * blocks.length) / spots.length);
    pos.set([(spot[0] - 200) * scale, (155 - spot[1]) * scale, lift * size - layer * size * 1.3], i * 3);
    dims.set([size * 0.92, size * 0.92, size * 1.25], i * 3);
  });
  lay(others, cells.plain, 0);
  lay(greens, cells.accent, 1.5);
  return { pos, size: dims, centre: [0, 0.85, 0, 1], turn: [0, 0.08, 0, 0], spin: 0, sway: 0.26, light: 1.15, isMark: true, isWord: true };
}

function cubeGeometry() {
  const out: number[] = [];
  const faces: [number[], number[], number[]][] = [
    [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [-1, 0, 0], [0, 1, 0]],
    [[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]],
    [[0, 1, 0], [1, 0, 0], [0, 0, -1]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]],
  ];
  for (const [nrm, u, v] of faces)
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]])
      out.push(...[0, 1, 2].map((k) => (nrm[k] + u[k] * a + v[k] * b) / 2), ...nrm);
  return new Float32Array(out);
}

export function SystemField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // The text comes first: set the scene up in the first idle moment after it.
    let stop: (() => void) | undefined, poll = 0;
    const begin = () => { stop = start(canvas, () => setFallback(true), (id) => { poll = id; }); };
    const idle = 'requestIdleCallback' in window;
    const handle = idle ? window.requestIdleCallback(begin, { timeout: 900 }) : window.setTimeout(begin, 200);
    return () => {
      idle ? window.cancelIdleCallback(handle) : window.clearTimeout(handle);
      window.clearTimeout(poll);
      stop?.();
    };
  }, []);

  if (fallback) return <HeroEnvironment />;
  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 h-[100dvh] w-screen" />;
}

/** Compiles the program, then hands over to `run`. Returns its cleanup. */
function start(canvas: HTMLCanvasElement, onFail: () => void, onPoll: (id: number) => void): (() => void) | undefined {
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: true, powerPreference: 'high-performance' });
    if (!gl) { onFail(); return; }

    const program = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    // Asking for the link status blocks until the driver is done, so poll for it.
    const parallel = gl.getExtension('KHR_parallel_shader_compile');
    let dispose: (() => void) | undefined, cancelled = false;
    const whenLinked = () => {
      if (cancelled) return;
      if (parallel && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) { onPoll(window.setTimeout(whenLinked, 30)); return; }
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.error('SystemField', gl.getProgramInfoLog(program));
        onFail();
        return;
      }
      dispose = run(canvas, gl, program);
    };
    whenLinked();
    return () => { cancelled = true; dispose?.(); };
}

function run(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext, program: WebGLProgram) {
    gl.useProgram(program);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);
    gl.clearColor(0, 0, 0, 0);
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const U = {
      mix: uniform('uMix'), arc: uniform('uArc'), jitter: uniform('uJitter'), time: uniform('uTime'), aspect: uniform('uAspect'), motion: uniform('uMotion'),
      cA: uniform('uCenterA'), cB: uniform('uCenterB'), tA: uniform('uTurnA'), tB: uniform('uTurnB'),
      light: uniform('uLight'), tint: uniform('uTint'), lamp: uniform('uLamp'),
      clear: uniform('uClear'), open: uniform('uOpen'), clearCount: uniform('uClearCount'),
    };

    const attribute = (slot: number, parts: number, divisor: number, stride = 0, offset = 0) => {
      gl.enableVertexAttribArray(slot);
      gl.vertexAttribPointer(slot, parts, gl.FLOAT, false, stride, offset);
      gl.vertexAttribDivisor(slot, divisor);
    };
    const cube = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, cube);
    gl.bufferData(gl.ARRAY_BUFFER, cubeGeometry(), gl.STATIC_DRAW);
    attribute(0, 3, 0, 24, 0);
    attribute(1, 3, 0, 24, 12);
    const seedBuffer = gl.createBuffer(), toneBuffer = gl.createBuffer();
    // One position and one size buffer per formation, bound to slot A or B on demand.
    let buffers = new Map<Formation, [WebGLBuffer, WebGLBuffer]>();

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rtl = document.documentElement.dir === 'rtl';
    let field: ReturnType<typeof buildFormations> | null = null;
    let width = 0, height = 0, aspect = 1, ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    let sections: { top: number; height: number; stage: number }[] = [];
    let texts: { left: number; top: number; width: number; height: number; pinned: boolean; kind?: string }[] = [];
    const clearData = new Float32Array(MAX_CLEAR * 4), openData = new Float32Array(MAX_CLEAR);
    let boundA: Formation | null = null, boundB: Formation | null = null;

    const line = document.querySelector<HTMLElement>('[data-block-word]');
    const words: string[] = line ? JSON.parse(line.dataset.blockWord || '[]') : [];
    // What the hero shows: a job picture by name, or a headline word by index.
    type Front = string | number;
    let built = new Map<Front, Formation>(), from: Front = 0, to: Front = 0, changed = -1e9, wordIndex = 0;
    const front = (key: Front) => {
      let f = built.get(key);
      if (!f) {
        f = typeof key === 'string' ? buildScene(key, field!.tone, field!.n, width, height) : buildWord(words[key], line!, field!.n, width, height);
        built.set(key, f);
      }
      return f;
    };
    const show = (next: Front) => {
      if (next === to) return;
      from = to; to = next; changed = performance.now();
      if (reduced) render(changed);
    };
    const onWord = (e: Event) => {
      const next = (e as CustomEvent<number>).detail;
      if (!words[next]) return;
      wordIndex = next;
      if (typeof to === 'number') show(next);
    };
    const onScene = (e: Event) => {
      const next = (e as CustomEvent<string | null>).detail;
      show(next && SCENES[next] ? next : wordIndex);
      // The caption is mounted by React just after this event.
      window.setTimeout(measure, 60);
    };

    const upload = (f: Formation) => {
      const pair = [gl.createBuffer()!, gl.createBuffer()!] as [WebGLBuffer, WebGLBuffer];
      [f.pos, f.size].forEach((data, i) => { gl.bindBuffer(gl.ARRAY_BUFFER, pair[i]); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); });
      buffers.set(f, pair);
      return pair;
    };
    const bind = (f: Formation, slot: number) => {
      const pair = buffers.get(f) ?? upload(f);
      gl.bindBuffer(gl.ARRAY_BUFFER, pair[0]); attribute(slot, 3, 1);
      gl.bindBuffer(gl.ARRAY_BUFFER, pair[1]); attribute(slot + 1, 3, 1);
    };

    const measure = () => {
      sections = Array.from(document.querySelectorAll<HTMLElement>('[data-visual-state]'))
        .map((el) => ({ top: el.getBoundingClientRect().top + window.scrollY, height: el.offsetHeight, stage: Number(el.dataset.visualState) }))
        .sort((a, b) => a.top - b.top);
      texts = Array.from(document.querySelectorAll<HTMLElement>('[data-clear]'))
        .map((el) => ({ ...layoutBox(el), kind: el.dataset.clear, pinned: el.dataset.clear === 'hero' || el.dataset.clear === 'job' }))
        .filter((box) => box.width > 0);
    };
    const resize = () => {
      const nextAspect = window.innerWidth / window.innerHeight;
      const rebuild = !field || window.innerWidth !== width;
      width = window.innerWidth; height = window.innerHeight; aspect = nextAspect;
      canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (rebuild) {
        buffers.forEach((pair) => pair.forEach((b) => gl.deleteBuffer(b)));
        buffers = new Map(); boundA = boundB = null; built = new Map();
        field = buildFormations(width < 768 ? 2 : 4, aspect, rtl);
        gl.bindBuffer(gl.ARRAY_BUFFER, seedBuffer); gl.bufferData(gl.ARRAY_BUFFER, field.seed, gl.STATIC_DRAW); attribute(6, 4, 1);
        gl.bindBuffer(gl.ARRAY_BUFFER, toneBuffer); gl.bufferData(gl.ARRAY_BUFFER, field.tone, gl.STATIC_DRAW); attribute(7, 2, 1);
      }
      measure();
    };

    /** Which two formations the scroll position sits between, and how far. */
    const locate = () => {
      const line = window.scrollY + height * 0.62;
      const reach = height * 0.36;
      for (let i = 1; i < sections.length; i++) {
        const p = (line - (sections[i].top - reach)) / (reach * 2);
        if (p < 0) return { a: sections[i - 1].stage, b: sections[i - 1].stage, p: 0 };
        if (p < 1) return { a: sections[i - 1].stage, b: sections[i].stage, p };
      }
      const end = sections[sections.length - 1]?.stage ?? 0;
      return { a: end, b: end, p: 0 };
    };

    const started = performance.now();
    let frame = 0, last = started, shownP = -1, slow = 0, frames = 0;

    const turnOf = (f: Formation, t: number): [number, number, number, number] =>
      [f.turn[0] + t * f.spin + Math.sin(t * 0.45) * f.sway, f.turn[1], f.turn[2], f.turn[3]];

    /** The two marks belong to their sections, so they travel with the page. */
    const anchor = (f: Formation): [number, number, number, number] => {
      let shift = 0;
      if (f.isWord) shift = window.scrollY;
      const end = sections[sections.length - 1];
      if (field && end && f.isMark && !f.isWord && f !== field.get('zigzag')) shift = window.scrollY - Math.max(0, end.top + end.height / 2 - height / 2);
      return [f.centre[0], f.centre[1] + (shift / height) * 10, f.centre[2], f.centre[3]];
    };

    /** Sends the openings for the text now on screen; each widens as its text arrives. */
    const clearText = () => {
      const unit = 10 / height, y = window.scrollY, pad = width < 768 ? 8 : 16;
      let count = 0;
      for (const box of texts) {
        // The headline is not there yet while the opening job runs.
        if (box.kind === 'hero' && typeof to === 'string') continue;
        const top = box.top - y, bottom = top + box.height;
        if (bottom < -20 || top > height + 20 || count === MAX_CLEAR) continue;
        const open = box.pinned ? 1 : ease(clamp((height * 1.02 - top) / (height * 0.26)));
        clearData[count * 4] = (box.left + box.width / 2 - width / 2) * unit;
        clearData[count * 4 + 1] = (height / 2 - (top + bottom) / 2) * unit;
        clearData[count * 4 + 2] = (box.width / 2 + pad) * unit * (0.35 + open * 0.65);
        clearData[count * 4 + 3] = (box.height / 2 + pad * 0.6) * unit * (0.35 + open * 0.65);
        openData[count++] = open;
      }
      gl.uniform4fv(U.clear, clearData);
      gl.uniform1fv(U.open, openData);
      gl.uniform1i(U.clearCount, count);
    };

    const render = (now: number) => {
      if (!field) return;
      const t = reduced ? 0 : (now - started) / 1000;
      const job = typeof to === 'string';
      const intro = reduced ? 1 : job ? clamp((t - 0.15) / 1.5) : clamp((t - 0.5) / 2.3);
      const at = locate();
      const stage = (i: number) => (i === 0 && line ? front(to) : field!.stage(i));
      let A = stage(at.a), B = stage(at.b), p = ease(at.p), arc = 1, timed = false;
      if (at.a === 0 && at.p === 0 && line) {
        const landing = !job && typeof from === 'string';
        const morph = reduced ? 1 : clamp((now - changed) / (landing ? 1700 : job ? 950 : 1250));
        if (morph < 1) { A = front(from); p = morph; arc = landing ? 0.85 : 0.3; timed = true; }
        else if (intro < 1) { A = field.get('zigzag'); p = intro; }
      }
      // Ease toward the scroll position so a fast flick still reads as motion.
      if (A !== boundA || B !== boundB) {
        shownP = B === boundA && A !== B ? 1 : A === boundB && A !== B ? 0 : shownP < 0 || A === B ? p : clamp(shownP);
        bind(A, 2); bind(B, 4); boundA = A; boundB = B;
      }
      shownP = timed ? p : shownP + (p - shownP) * (reduced ? 1 : 0.16);
      gl.uniform1f(U.arc, arc);
      gl.uniform1f(U.jitter, B.isWord ? (width < 768 ? 0.15 : 0.5) : 1);

      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(U.mix, shownP);
      gl.uniform1f(U.time, t);
      gl.uniform1f(U.aspect, aspect);
      gl.uniform1f(U.motion, reduced ? 0 : 1);
      gl.uniform4fv(U.cA, anchor(A));
      gl.uniform4fv(U.cB, anchor(B));
      gl.uniform4fv(U.tA, turnOf(A, t));
      gl.uniform4fv(U.tB, turnOf(B, t));
      gl.uniform3f(U.lamp, Math.sin(t * 0.6) * 4, 1.5, 2.2);
      gl.uniform1f(U.light, A.light + (B.light - A.light) * shownP);
      clearText();
      const tint = (f: Formation) => (f.isMark ? 0 : 1);
      gl.uniform1f(U.tint, tint(A) + (tint(B) - tint(A)) * shownP);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, field.n);
    };

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      // A weak GPU gets a lower resolution rather than a stutter.
      const dt = now - last; last = now;
      if (++frames > 30 && dt < 400) slow = dt > 30 ? slow + 1 : Math.max(0, slow - 1);
      if (slow > 40 && ratio > 0.7) { ratio *= 0.72; slow = 0; frames = 0; resize(); }
      render(now);
    };

    const still = () => render(performance.now());
    resize();
    window.addEventListener('block-word', onWord);
    window.addEventListener('block-scene', onScene);
    // The words are sampled from the web font, so rebuild once it has arrived.
    document.fonts?.ready.then(() => { built = new Map(); boundA = boundB = null; });
    document.documentElement.dataset.field = 'on';
    if (document.documentElement.dataset.job === 'run') { from = to = 'message'; }
    window.dispatchEvent(new Event('field-ready'));
    // Fonts, images and the accordion all move section edges after first paint.
    const observer = new ResizeObserver(() => { measure(); if (reduced) still(); });
    observer.observe(document.body);
    window.addEventListener('resize', resize);
    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden && !reduced) { last = performance.now(); frame = requestAnimationFrame(loop); }
    };
    if (reduced) {
      still();
      window.addEventListener('scroll', still, { passive: true });
    } else {
      frame = requestAnimationFrame(loop);
      document.addEventListener('visibilitychange', onVisibility);
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      delete document.documentElement.dataset.field;
      window.removeEventListener('block-word', onWord);
      window.removeEventListener('block-scene', onScene);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', still);
      document.removeEventListener('visibilitychange', onVisibility);
      buffers.forEach((pair) => pair.forEach((b) => gl.deleteBuffer(b)));
      [cube, seedBuffer, toneBuffer].forEach((b) => gl.deleteBuffer(b));
      gl.deleteProgram(program);
    };
}
