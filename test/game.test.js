import test from "node:test";
import assert from "node:assert/strict";
import {
  DIFFICULTIES,
  parseDifficulty,
  generateSecretNumber,
  evaluateGuess,
  getHint,
  updateHighScore,
} from "../src/game.js";

test("parseDifficulty handles numbers, names, and invalid inputs", () => {
  assert.deepEqual(parseDifficulty("1"), DIFFICULTIES.easy);
  assert.deepEqual(parseDifficulty("medium"), DIFFICULTIES.medium);
  assert.deepEqual(parseDifficulty(" 3 "), DIFFICULTIES.hard);
  assert.equal(parseDifficulty("invalid"), null);
});

test("generateSecretNumber stays within bounds", () => {
  for (let i = 0; i < 50; i++) {
    const n = generateSecretNumber(1, 100);
    assert.ok(n >= 1 && n <= 100 && Number.isInteger(n));
  }
});

test("evaluateGuess returns higher, lower, or correct", () => {
  assert.equal(evaluateGuess(50, 50), "correct");
  assert.equal(evaluateGuess(25, 50), "higher");
  assert.equal(evaluateGuess(75, 50), "lower");
});

test("getHint provides parity and narrowed range", () => {
  const hint = getHint(42, 1, 100);
  assert.match(hint, /even/);
  assert.match(hint, /between 1 and 50/);
});

test("updateHighScore tracks fewest attempts per difficulty", () => {
  const scores = {};
  assert.equal(updateHighScore(scores, "Medium", 4), true);
  assert.equal(scores.Medium, 4);
  assert.equal(updateHighScore(scores, "Medium", 5), false);
  assert.equal(scores.Medium, 4);
  assert.equal(updateHighScore(scores, "Medium", 2), true);
  assert.equal(scores.Medium, 2);
});
