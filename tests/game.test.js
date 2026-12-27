// Rules of the story game. Run with: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { END_X, ITEMS, KEYS, PLACES, gateX, jump, limit, placeAt, pressed, step, touches } from '../src/lib/game.js';
import { titleCase } from '../src/lib/titleCase.js';

const DT = 1 / 60;
const at = (x) => ({ x, y: 0, vy: 0, landed: false });

/** Stand under x, jump once, and report whether the figure ever touched or landed on the thing. */
function hop(x, thing, check) {
  let body = jump(at(x));
  for (let i = 0; i < 120; i += 1) {
    body = step(body, 0, DT, END_X);
    if (check(body, thing)) return true;
    if (body.landed) break;
  }
  return false;
}

test('a shut gate stops you, an open one lets you through', () => {
  const none = Array(PLACES).fill(false);
  assert.equal(limit(none), gateX(0) - 22);
  assert.equal(limit(none.map((_, i) => i === 0)), gateX(1) - 22);
  assert.equal(limit(none.map(() => true)), END_X);
  let body = at(0);
  for (let i = 0; i < 600; i += 1) body = step(body, 1, DT, limit(none));
  assert.equal(body.x, limit(none));
  assert.equal(body.blocked, true);
});

test('everything you must collect can be reached by jumping under it', () => {
  for (const item of ITEMS) assert.ok(hop(item.x, item, touches), `${item.id} is out of reach`);
});

test('every key can be pressed by landing on it', () => {
  for (const key of KEYS) assert.ok(hop(key.x, key, pressed), `${key.id} cannot be pressed`);
});

test('everything sits on the near side of the gate it opens', () => {
  for (const thing of [...ITEMS, ...KEYS]) {
    assert.equal(placeAt(thing.x), thing.place, thing.id);
    if (thing.place < PLACES - 1) assert.ok(thing.x < gateX(thing.place) - 22, thing.id);
  }
});

test('no double jump', () => {
  const up = step(jump(at(0)), 0, DT, END_X);
  assert.equal(jump(up), up);
});

test('the first script still works', () => {
  assert.equal(titleCase('ada obi'), 'Ada Obi');
  assert.equal(titleCase("mary-jane o'neil"), "Mary-Jane O'Neil");
});
