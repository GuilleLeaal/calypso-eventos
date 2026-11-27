const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");

const source = ts.transpileModule(fs.readFileSync(path.resolve(__dirname, "../src/components/home/heroMode.ts"), "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;

function visit(hour, preferences = new Map()) {
  const exports = {};
  const react = { useSyncExternalStore: (_, getSnapshot) => getSnapshot() };
  const window = {
    localStorage: {
      getItem: (key) => preferences.get(key) ?? null,
      setItem: (key, value) => preferences.set(key, value),
    },
  };
  function VisitDate() { return new Date(`2026-11-27T${hour}:00-03:00`); }
  new Function("require", "exports", "window", "Date", source)(() => react, exports, window, VisitDate);
  return exports;
}

test("Día is the first-visit default in both time periods", () => {
  assert.equal(visit("11:00").useHeroMode(), "day");
  assert.equal(visit("22:00").useHeroMode(), "day");
});

test("preferences are remembered independently for each Montevideo time period", () => {
  const preferences = new Map();

  visit("17:00", preferences).setHeroMode("night");
  assert.equal(visit("23:00", preferences).useHeroMode(), "night");
  assert.equal(visit("06:59", preferences).useHeroMode(), "night");
  assert.equal(visit("07:00", preferences).useHeroMode(), "day");
  assert.equal(visit("16:59", preferences).useHeroMode(), "day");

  visit("08:00", preferences).setHeroMode("night");
  visit("18:00", preferences).setHeroMode("day");
  assert.equal(visit("12:00", preferences).useHeroMode(), "night");
  assert.equal(visit("20:00", preferences).useHeroMode(), "day");
});

test("the mode can still change when storage is unavailable", () => {
  const blocked = {
    get() { throw new Error("Storage unavailable"); },
    set() { throw new Error("Storage unavailable"); },
  };
  const page = visit("22:00", blocked);
  assert.equal(page.useHeroMode(), "day");
  page.setHeroMode("night");
  assert.equal(page.useHeroMode(), "night");
  assert.equal(visit("22:00", blocked).useHeroMode(), "day");
});
