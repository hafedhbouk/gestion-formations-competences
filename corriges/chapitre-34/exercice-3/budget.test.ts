import assert from "node:assert/strict";
import { test } from "node:test";
import { Budget } from "./budget.ts";

test("deux demandes simultanées ne dépassent pas le budget", () => {
  const budget = new Budget(1000, () => "2027-01-04");
  assert.equal(budget.reserver("u1", 600), true);
  assert.equal(budget.reserver("u1", 600), false);
});
test("rend les jetons réservés et non utilisés", () => {
  const budget = new Budget(1000, () => "2027-01-04");
  budget.reserver("u1", 600);
  budget.regulariser("u1", 600, 240);
  assert.equal(budget.reste("u1"), 760);
});
test("sépare les personnes et les jours", () => {
  let jour = "2027-01-04";
  const budget = new Budget(1000, () => jour);
  budget.reserver("u1", 1000);
  assert.equal(budget.reste("u2"), 1000);
  jour = "2027-01-05";
  assert.equal(budget.reste("u1"), 1000);
});
