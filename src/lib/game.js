/**
 * The rules of the story walk, kept free of React and the DOM so they can be tested.
 * World units: x grows to the right, y is 0 on the ground and negative above it.
 */
export const SPACING = 640;
export const GATE_AT = 250;
export const PLACES = 6;
export const SPEED = 190;
export const GRAVITY = 1500;
export const JUMP = 500;
export const START_X = -110;
export const MIN_X = -200;
export const END_X = (PLACES - 1) * SPACING + 210;
export const FIGURE_HEIGHT = 104;
const SIZES = [0.6, 0.7, 0.8, 0.9, 1, 1];

export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
export const gateX = (i) => i * SPACING + GATE_AT;
export const placeAt = (x) => clamp(Math.floor((x - GATE_AT) / SPACING) + 1, 0, PLACES - 1);

/** You grow up on the way. */
export function sizeAt(x) {
  const p = clamp(x / SPACING, 0, PLACES - 1);
  const i = Math.floor(p);
  return SIZES[i] + (SIZES[Math.min(PLACES - 1, i + 1)] - SIZES[i]) * (p - i);
}

/** How far right you can walk: up to the first gate that is still shut. */
export function limit(done) {
  for (let i = 0; i < PLACES - 1; i += 1) if (!done[i]) return gateX(i) - 22;
  return END_X;
}

/** Advance the figure by dt seconds. `dir` is -1, 0 or 1. */
export function step(body, dir, dt, maxX) {
  const x = clamp(body.x + dir * SPEED * dt, MIN_X, maxX);
  let { y, vy } = body;
  let landed = false;
  if (y < 0 || vy < 0) {
    vy += GRAVITY * dt;
    y += vy * dt;
    if (y >= 0) {
      y = 0;
      vy = 0;
      landed = true;
    }
  }
  return { x, y, vy, landed, blocked: dir > 0 && x >= maxX && body.x + dir * SPEED * dt > maxX };
}

export const jump = (body) => (body.y === 0 && body.vy === 0 ? { ...body, vy: -JUMP } : body);

/** Does the figure overlap a floating thing? */
export function touches(body, item, size = sizeAt(body.x)) {
  const top = body.y - FIGURE_HEIGHT * size;
  return Math.abs(body.x - item.x) < 34 && top <= item.y + 16 && body.y >= item.y - 16;
}

/** A key on the ground is pressed by landing on it. */
export const pressed = (body, key) => body.landed && Math.abs(body.x - key.x) < 32;

export const NAMES = ['ada obi', 'emeka eze', 'tari dokubo'];
/** Things to jump for, and keys to land on, place by place. */
export const ITEMS = [
  { place: 0, id: 'crayon', x: -45, y: -128, label: 'crayon' },
  ...['N', 'a', 'g', 'a'].map((letter, i) => ({ place: 2, id: `letter-${i}`, x: 2 * SPACING - 90 + i * 60, y: -130, letter })),
  { place: 4, id: 'tag', x: 4 * SPACING - 50, y: -128, label: 'tag' },
  { place: 5, id: 'pencil', x: 5 * SPACING - 40, y: -128, label: 'pencil' },
];
export const KEYS = [
  { place: 1, id: 'enter', x: SPACING - 55, label: 'enter' },
  { place: 3, id: 'play', x: 3 * SPACING - 45, label: '▶' },
];
