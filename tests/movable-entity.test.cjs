const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
require('../src/movable-entity-runtime.js');
const M = globalThis.MovableEntityMechanic;
const movableCss = fs.readFileSync(path.resolve(__dirname, '..', 'src', 'movable-entity-runtime.css'), 'utf8');
const iconsCss = fs.readFileSync(path.resolve(__dirname, '..', 'src', 'icons-runtime.css'), 'utf8');
const movableJs = fs.readFileSync(path.resolve(__dirname, '..', 'src', 'movable-entity-runtime.js'), 'utf8');

const grid = ['##E##','#.D.#','#.C.#','#...#','#...#','#.S.#','#####'];

test('north-facing cart maps physical steps to forward and backward', () => {
  assert.equal(M.directionForStep([2,2],[1,2],'north'), 'forward');
  assert.equal(M.directionForStep([2,2],[3,2],'north'), 'backward');
  assert.equal(M.directionForStep([2,2],[2,1],'north'), null);
});

test('closed door blocks forward movement while backward movement remains available', () => {
  const forward = M.movementCheck({ grid, from:[2,2], to:[1,2], hero:[5,2], facing:'north', doorChar:'D', doorOpen:false });
  const backward = M.movementCheck({ grid, from:[2,2], to:[3,2], hero:[5,2], facing:'north', doorChar:'D', doorOpen:false });
  assert.equal(forward.allowed, false);
  assert.equal(forward.reason, 'door');
  assert.equal(backward.allowed, true);
  assert.equal(backward.direction, 'backward');
});

test('opening the door makes the same physical forward step legal', () => {
  const result = M.movementCheck({ grid, from:[2,2], to:[1,2], hero:[5,2], facing:'north', doorChar:'D', doorOpen:true });
  assert.equal(result.allowed, true);
  assert.equal(result.direction, 'forward');
});

test('cart cannot move onto the hero and reaches the goal only on E', () => {
  const blocked = M.movementCheck({ grid, from:[4,2], to:[5,2], hero:[5,2], facing:'north', doorChar:'D', doorOpen:true });
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.reason, 'hero');
  assert.equal(M.isAtGoal([0,2], grid, 'E'), true);
  assert.equal(M.isAtGoal([1,2], grid, 'E'), false);
});

test('door swing space must be clear of both the cart and the hero', () => {
  assert.equal(M.doorSwingIsClear({ swingCell:[2,2], cart:[2,2], hero:[3,2] }), false);
  assert.equal(M.doorSwingIsClear({ swingCell:[2,2], cart:[3,2], hero:[2,2] }), false);
  assert.equal(M.doorSwingIsClear({ swingCell:[2,2], cart:[3,2], hero:[1,1] }), true);
});

test('active subject classes distinguish active hero vs active cart with inside-cell cues', () => {
  assert.deepEqual(M.activeSubjectClasses('hero'), {
    active: 'hero',
    heroClass: 'movable-hero-selected',
    cartClass: 'movable-entity-inactive'
  });
  assert.deepEqual(M.activeSubjectClasses('cart'), {
    active: 'cart',
    heroClass: 'movable-entity-inactive',
    cartClass: 'movable-entity-selected'
  });
  assert.match(movableJs, /movable-active-pill/);
  assert.match(movableCss, /\.cell\.movable-hero-selected/);
  assert.match(movableCss, /\.cell\.movable-entity-inactive/);
  assert.match(movableCss, /\.movable-active-pill/);
});

test('blocked door-swing warning outranks selected cart and hero cell styles', () => {
  assert.match(iconsCss, /\.cell\.movable-door-swing-blocked\s*\{/);
  assert.match(iconsCss, /\.cell\.movable-entity-selected\.movable-door-swing-blocked\s*\{/);
  assert.match(iconsCss, /\.cell\.movable-hero-selected\.movable-door-swing-blocked\s*\{/);
});
