import test from "node:test";
import assert from "node:assert/strict";
import { pickCardHoverTilt } from "./card-tilt";

test("pickCardHoverTilt always keeps magnitude within 1.5 to 2.5 degrees", () => {
  const samples = [
    pickCardHoverTilt(0, 0),
    pickCardHoverTilt(0.49, 0.5),
    pickCardHoverTilt(0.5, 1),
    pickCardHoverTilt(0.99, 0.25),
    pickCardHoverTilt(-2, 5),
    pickCardHoverTilt(Number.NaN, Number.NaN),
  ];

  for (const sample of samples) {
    const absDeg = Math.abs(sample.angleDeg);
    assert.ok(absDeg >= 1.5 && absDeg <= 2.5, `Expected |${sample.angleDeg}| in [1.5, 2.5]`);
    assert.ok(sample.sign === 1 || sample.sign === -1);
  }
});

test("pickCardHoverTilt chooses left (-1) or right (+1) tilt based on directionRandom", () => {
  const left = pickCardHoverTilt(0.1, 0.5);
  const right = pickCardHoverTilt(0.9, 0.5);

  assert.equal(left.sign, -1);
  assert.equal(left.angleDeg, -2);
  assert.equal(right.sign, 1);
  assert.equal(right.angleDeg, 2);
});

test("pickCardHoverTilt alternates away from previousSign for most hovers", () => {
  const flipped = pickCardHoverTilt(0.2, 0.5, 1);
  const kept = pickCardHoverTilt(0.9, 0.5, 1);

  assert.equal(flipped.sign, -1);
  assert.equal(flipped.angleDeg, -2);
  assert.equal(kept.sign, 1);
  assert.equal(kept.angleDeg, 2);
});
