import assert from "node:assert/strict";
import test from "node:test";
import { formatIngredientAmount, nextServingCount, scaleIngredient } from "../src/features/recipes/servings";

test("scales numeric ingredient amounts without changing unit or note", () => {
  const ingredient = { amount: 600, unit: "g", item: "lohifilee", note: "paloina" };
  assert.deepEqual(scaleIngredient(ingredient, 5, 4), { ...ingredient, amount: 750 });
});

test("serving count changes by whole servings and never falls below one", () => {
  assert.equal(nextServingCount(4, 1), 5);
  assert.equal(nextServingCount(1, -1), 1);
});

test("formats at most two decimals using each page locale", () => {
  assert.equal(formatIngredientAmount(0.5, 5, 4, "fi-FI"), "0,63");
  assert.equal(formatIngredientAmount(0.5, 5, 4, "en-GB"), "0.63");
});

test("ingredients without a numeric amount remain unscaled", () => {
  const ingredient = { amount: null, unit: "", item: "suolaa", note: "maun mukaan" };
  assert.equal(scaleIngredient(ingredient, 8, 4), ingredient);
  assert.equal(formatIngredientAmount(null, 8, 4, "fi-FI"), "");
});
