"use strict";
const test = require("node:test"), assert = require("node:assert"), fs = require("node:fs");
const R = require("../demo/src/rules.js"), strings = require("../demo/src/strings.js"), { build, problems, OUT } = require("../scripts/build-demo.js");
const all = { registration: "2017-03-10", inspection: "2018-05-20", fitting: "2026-12-01", tag: "2028-06-30" };

test("LPG: the starting date depends on how the tank came to the car", () => {
  assert.equal(R.deadline("lpg", "factory", all).expiry, "2027-03-10");
  assert.equal(R.deadline("lpg", "retrofit", all).expiry, "2028-05-20");
  const r = R.deadline("lpg", "replacement", all);
  assert.equal(r.expiry, "2036-12-01");
  assert.equal(r.provisional, true, "open point L4 must be shown");
});
test("CNG: the deadline is the one on the tag, never calculated", () => {
  assert.equal(R.deadline("cng", "factory", all).expiry, "2028-06-30");
  assert.equal(R.deadline("cng", "factory", { registration: "2020-01-01" }), null);
});
test("a date still to come or unknown gives a reason, never an estimate", () => {
  assert.deepEqual(R.due("lpg", "factory", all, "waiting"), { expiry: null, start: null, basis: "registration", state: "waiting", provisional: false });
  assert.equal(R.due("lpg", "retrofit", {}, "unknown").basis, "inspection");
  assert.equal(R.due("cng", "factory", {}, "unknown").basis, "tag");
  assert.equal(R.due("lpg", "factory", all, "known").expiry, "2027-03-10");
});
test("which answers are offered", () => {
  assert.deepEqual(R.dateStates("lpg", "replaced", "replacement"), ["known"]);
  assert.deepEqual(R.dateStates("lpg", "new", "retrofit"), ["known", "waiting"]);
  assert.deepEqual(R.dateStates("lpg", "found", "factory"), ["known", "waiting", "unknown"]);
  assert.deepEqual(R.dateStates("cng", "found", "factory"), ["known", "unknown"]);
});
test("two businesses, different dates: the nearest is shown, for the present tank only", () => {
  const r = (code, expiry) => ({ code, due: { expiry } });
  let s = R.shown([r("A", "2030-01-01"), r("A", "2029-01-01"), r("OLD", "2020-01-01")]);
  assert.equal(s.record.due.expiry, "2029-01-01"); assert.equal(s.differ, true);
  s = R.shown([r("A", null), r("A", "2029-01-01")]);
  assert.equal(s.record.due.expiry, "2029-01-01"); assert.equal(s.differ, false);
  assert.equal(R.shown([r("A", null)]).record.due.expiry, null);
  assert.equal(R.shown([]), null);
});
test("no date, no deadline", () => {
  assert.equal(R.deadline("lpg", "factory", {}), null);
  assert.equal(R.deadline("lpg", "retrofit", { registration: "2020-01-01" }), null);
  assert.equal(R.deadline("lpg", "factory", { registration: "2020-02-31" }), null);
});
test("29 February ends on the last day of February", () => assert.equal(R.addYears("2016-02-29", 10), "2026-02-28"));
test("status at the edges", () => {
  assert.equal(R.status("2026-12-22", "2026-12-22").level, "soon");
  assert.equal(R.status("2026-12-21", "2026-12-22").level, "over");
  assert.equal(R.status(R.addDays("2026-12-22", 90), "2026-12-22").level, "soon");
  assert.equal(R.status(R.addDays("2026-12-22", 91), "2026-12-22").level, "ok");
});
test("the same tank gives the same code however it is typed", () => {
  assert.equal(R.demoTankCode("E99 67R-01 00001", "ab 123"), R.demoTankCode("e9967r0100001", "AB-123"));
  assert.notEqual(R.demoTankCode("E1", "123"), R.demoTankCode("E1", "124"));
  assert.notEqual(R.demoTankCode("E1", "123"), R.demoTankCode("E2", "123"));
});
test("VIN", () => {
  assert.equal(R.vinProblem("zzz dema 0000000001"), null);
  assert.equal(R.vinProblem("ZZZ"), "length");
  assert.equal(R.vinProblem("ZZZDEMO0000000001"), "letters");
});
test("both languages complete, no forbidden word", () => assert.deepEqual(problems(strings), []));
test("the check refuses a forbidden word and a missing text", () => {
  assert.equal(problems({ it: { a: "il tuo wallet" }, en: { a: "x", b: "y" } }).length, 2);
});
test("demo/index.html is up to date with its sources", () => assert.equal(fs.readFileSync(OUT, "utf8"), build()));
