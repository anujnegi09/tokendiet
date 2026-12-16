import assert from "node:assert/strict";
import test from "node:test";
import { models } from "../src/lib/data/models.ts";
import { calculateCost, percentSaved } from "../src/lib/engine/pricing.ts";
import { getSavingLevers } from "../src/lib/engine/levers.ts";
import { recommendTier } from "../src/lib/engine/tiers.ts";
import { tiers } from "../src/lib/data/tiers.ts";

test("calculates monthly and annual token cost", () => {
  const cost = calculateCost(models[0], { callsPerMonth: 1_000, inputTokensPerCall: 1_000, outputTokensPerCall: 500 });
  assert.equal(cost.inputTokens, 1_000_000);
  assert.equal(cost.outputTokens, 500_000);
  assert.ok(Math.abs(cost.monthlyCost - 0.45) < 1e-10);
  assert.ok(Math.abs(cost.annualCost - 5.4) < 1e-10);
});

test("returns practical levers and savings percentages", () => {
  const cost = calculateCost(models[0], { callsPerMonth: 10_000, inputTokensPerCall: 2_000, outputTokensPerCall: 1_000 });
  const levers = getSavingLevers(cost);
  assert.equal(levers.length, 3);
  assert.ok(levers.every((lever) => lever.estimatedMonthlySaving >= 0));
  assert.equal(percentSaved(100, 75), 25);
});

test("recommends Pro for higher monthly spend", () => {
  assert.equal(recommendTier(100, tiers).id, "pro");
  assert.equal(recommendTier(10, tiers).id, "free");
});
