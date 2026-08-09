import test from "node:test";
import assert from "node:assert/strict";

import {
  computeApproximateFitness,
  diagnoseCandidate,
  parseCandidates,
  parseCsvLine,
} from "../scripts/analyze_candidates.mjs";

test("parses quoted CSV values", () => {
  assert.deepEqual(parseCsvLine('alpha-1,"1,2",3'), ["alpha-1", "1,2", "3"]);
});
test("computes approximate Fitness", () => {
  const fitness = computeApproximateFitness(2, 10, 25);
  assert.ok(Math.abs(fitness - 1.264911064) < 1e-8);
});

test("parses candidates and optional drawdown", () => {
  const candidates = parseCandidates(
    "id,sharpe,returns_pct,turnover_pct,drawdown_pct\na,1.5,10,20,5\nb,1.0,5,10,\n",
  );
  assert.equal(candidates.length, 2);
  assert.equal(candidates[0].drawdownPercent, 5);
  assert.equal(candidates[1].drawdownPercent, null);
});

test("diagnoses weak and high-turnover candidates", () => {
  const diagnosis = diagnoseCandidate({
    sharpe: -0.2,
    turnoverPercent: 80,
    drawdownPercent: 20,
    approximateFitness: -0.1,
  });
  assert.match(diagnosis, /non-positive Sharpe/);
  assert.match(diagnosis, /very high turnover/);
  assert.match(diagnosis, /large drawdown/);
});
