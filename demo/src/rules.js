// The deadline rules, with no page around them: used by the demo and by the tests (test/rules.test.js).
// Sources and status of each rule: docs/REGULATIONS.md (L2-L4 for LPG, C11 for CNG).
(function (root) {
  "use strict";
  const RULE_VERSION = "it-lpg-1";
  const LPG_YEARS = 10;
  const DOCUMENT_DAYS = 30; // L16: the holder applies within thirty days of the change
  const SOON_DAYS = 90;

  // Dates are "YYYY-MM-DD" strings, computed in UTC so that no time zone moves them.
  function parse(d) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(d || ""));
    if (!m) return null;
    const t = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    return t.getUTCMonth() === +m[2] - 1 && t.getUTCDate() === +m[3] ? t : null;
  }
  const iso = (t) => t.toISOString().slice(0, 10);

  function addYears(d, years) {
    const t = parse(d);
    if (!t) return null;
    const month = t.getUTCMonth();
    t.setUTCFullYear(t.getUTCFullYear() + years);
    if (t.getUTCMonth() !== month) t.setUTCDate(0); // 29 February: the last day of February
    return iso(t);
  }
  function addDays(d, days) {
    const t = parse(d);
    if (!t) return null;
    t.setUTCDate(t.getUTCDate() + days);
    return iso(t);
  }
  const daysBetween = (from, to) => Math.round((parse(to) - parse(from)) / 86400000);

  // origin: "factory" (the tank the car was born with), "retrofit" (fitted with a later system),
  // "replacement" (a tank that took another's place).
  // dates: { registration, inspection, fitting, tag }
  function deadline(fuel, origin, dates) {
    if (fuel === "cng") {
      return parse(dates.tag) ? { expiry: dates.tag, start: null, basis: "tag", rule: "tag", provisional: false } : null;
    }
    const basis = { factory: "registration", retrofit: "inspection", replacement: "fitting" }[origin];
    const start = basis && dates[basis];
    if (!parse(start)) return null;
    return { expiry: addYears(start, LPG_YEARS), start, basis, rule: RULE_VERSION, provisional: origin === "replacement" };
  }

  const basisOf = (fuel, origin) => (fuel === "cng" ? "tag" : { factory: "registration", retrofit: "inspection", replacement: "fitting" }[origin]);

  // What may be said of the starting date (docs/COMBINATIONS.md, G-1 and G-2): known, still to come, or unknown.
  function dateStates(fuel, op, origin) {
    if (op === "replaced") return ["known"];
    if (op === "new") return fuel === "cng" ? ["known"] : ["known", "waiting"];
    return fuel === "lpg" && origin === "factory" ? ["known", "waiting", "unknown"] : ["known", "unknown"];
  }
  // The deadline, or the reason why there is none yet: never an estimate.
  function due(fuel, origin, dates, when) {
    const basis = basisOf(fuel, origin);
    if (when === "waiting" || when === "unknown") return { expiry: null, start: null, basis, state: when, provisional: false };
    return deadline(fuel, origin, dates);
  }
  // The deadline to show for a car (G-4): of the records on its present tank, the earliest date known.
  // `records`: the latest first, each with { code, due }.
  function shown(records) {
    const cur = records[0];
    if (!cur) return null;
    const dated = records.filter((r) => r.code === cur.code && r.due.expiry).sort((a, b) => (a.due.expiry < b.due.expiry ? -1 : 1));
    return { record: dated[0] || cur, differ: new Set(dated.map((r) => r.due.expiry)).size > 1 };
  }

  function status(expiry, today) {
    const days = daysBetween(today, expiry);
    return { days, level: days < 0 ? "over" : days <= SOON_DAYS ? "soon" : "ok" };
  }

  const normalize = (s) => String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  function vinProblem(vin) {
    const v = normalize(vin);
    if (v.length !== 17) return "length";
    return /[IOQ]/.test(v) ? "letters" : null;
  }
  // DEMO ONLY: a short code that is the same for the same approval and serial. The real one is computed by the
  // service with a secret key (docs/DESIGN.md §4.1); this one hides nothing.
  function demoTankCode(approval, serial) {
    const s = normalize(approval) + "|" + normalize(serial);
    let a = 0x811c9dc5, b = 0x9747b28c;
    for (let i = 0; i < s.length; i++) {
      a = Math.imul(a ^ s.charCodeAt(i), 0x01000193) >>> 0;
      b = Math.imul(b ^ s.charCodeAt(s.length - 1 - i), 0x01000193) >>> 0;
    }
    const h = (n) => n.toString(16).toUpperCase().padStart(8, "0");
    return h(a).slice(0, 4) + "-" + h(a).slice(4) + "-" + h(b).slice(0, 4);
  }

  const api = { RULE_VERSION, DOCUMENT_DAYS, SOON_DAYS, parse, addYears, addDays, daysBetween, deadline, due, dateStates, shown, status, normalize, vinProblem, demoTankCode };
  if (typeof module !== "undefined") module.exports = api; else root.Rules = api;
})(typeof self !== "undefined" ? self : this);
