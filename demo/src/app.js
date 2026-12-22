// The demo: an installer's register and an owner's view, on invented data kept in memory only.
(function () {
  "use strict";
  const R = self.Rules, WHO = "Officina Esempio";
  const now = new Date();
  const TODAY = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
  const back = (years, days) => R.addDays(R.addYears(TODAY, -years), days || 0);

  // Invented cars: VINs and plates are visibly not real.
  const CARS = [
    { vin: "ZZZDEMA0000000001", plate: "DEMO-01", model: "Berlina Alfa 1.4", km: 128400 },
    { vin: "ZZZDEMA0000000002", plate: "DEMO-02", model: "Utilitaria Beta 1.2", km: 94200 },
    { vin: "ZZZDEMA0000000003", plate: "DEMO-03", model: "Familiare Gamma 1.6", km: 176900 },
    { vin: "ZZZDEMA0000000004", plate: "DEMO-04", model: "Monovolume Delta", km: 61300 },
  ];
  const records = [];
  function add(r) {
    r.car = { ...r.car };
    r.code = R.demoTankCode(r.tank.approval, r.tank.serial);
    r.due = R.deadline(r.tank.fuel, r.origin, r.dates);
    r.id = records.length + 1;
    records.push(r);
    return r;
  }
  const seed = (i, op, origin, fuel, serial, dates, date) =>
    add({ op, origin, car: CARS[i], date, dates, tank: { fuel, maker: "Serbatoi Esempio", approval: "E99 67R-01 0000" + (i + 1), serial, capacity: 40 + i * 5 } });
  seed(0, "found", "factory", "lpg", "DEMO-10001", { registration: back(10, 38) }, back(1, 12));
  seed(1, "found", "retrofit", "lpg", "DEMO-10002", { inspection: back(10, -21) }, back(2, 40));
  seed(2, "replaced", "replacement", "lpg", "DEMO-10003", { fitting: back(3, 5) }, back(3, 5));
  seed(3, "found", "factory", "cng", "DEMO-20004", { tag: back(-1, 190) }, back(1, -60));

  let lang = /^it/i.test(navigator.language || "it") ? "it" : "en";
  let role = "installer", page = { name: "list" }, query = "", ownerVin = CARS[0].vin, form = null, errors = {}, flash = "";

  const t = (k, v) => String(self.Strings[lang][k]).replace(/\{(\w+)\}/g, (_, n) => (v && n in v ? v[n] : ""));
  const h = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const date = (d) => new Intl.DateTimeFormat(lang === "it" ? "it-IT" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(R.parse(d));
  const number = (n) => new Intl.NumberFormat(lang === "it" ? "it-IT" : "en-GB").format(n);

  // The tank now on a car: the latest record of that car.
  const byCar = (vin) => records.filter((r) => r.car.vin === vin).sort((a, b) => (b.date === a.date ? b.id - a.id : b.date < a.date ? -1 : 1));
  const isCurrent = (r) => byCar(r.car.vin)[0] === r;
  const elsewhere = (code, vin) => records.find((r) => r.code === code && r.car.vin !== vin && isCurrent(r));

  function away(days) {
    if (days === 0) return t("today");
    if (days < 0) return days === -1 ? t("agoDay") : t("agoDays", { n: number(-days) });
    if (days === 1) return t("inDay");
    if (days <= 120) return t("inDays", { n: days });
    const months = Math.floor(days / 30.44);
    if (months < 12) return t("inMonths", { n: months });
    const years = Math.floor(days / 365.25);
    return years <= 1 ? t("inYear") : t("inYears", { n: years });
  }
  const level = (r) => (isCurrent(r) ? R.status(r.due.expiry, TODAY).level : "past");
  const tag = (l) => `<span class="tag ${l}">${h(t(l))}</span>`;
  function why(due) {
    const key = { registration: "whyRegistration", inspection: "whyInspection", fitting: "whyFitting", tag: "whyTag" }[due.basis];
    return `<p>${h(t(key, { d: due.start ? date(due.start) : "" }))}</p>` + (due.provisional ? `<p class="soft">${h(t("provisional"))}</p>` : "");
  }
  // The tank as a gauge: full at the start of the term, empty at the deadline.
  function gauge(r) {
    const s = R.status(r.due.expiry, TODAY);
    const total = r.due.start ? R.daysBetween(r.due.start, r.due.expiry) : 1461;
    const left = Math.max(0, Math.min(1, s.days / total));
    return `<div class="gauge ${s.level}" aria-hidden="true"><i style="width:${(left * 100).toFixed(1)}%"></i></div>`;
  }
  const rows = (list) => `<dl class="details">${list.map(([k, v]) => `<dt>${h(k)}</dt><dd>${v}</dd>`).join("")}</dl>`;
  const evName = (r) => t({ replaced: "evReplaced", new: "evNew", found: "evFound" }[r.op]);

  function list() {
    const q = R.normalize(query);
    const found = records.filter((r) => isCurrent(r) || q)
      .filter((r) => !q || [r.car.vin, r.car.plate, r.tank.serial].some((x) => R.normalize(x).includes(q)))
      .sort((a, b) => (a.due.expiry < b.due.expiry ? -1 : 1));
    return found.length
      ? `<ul class="list">${found.map((r) => `<li><button class="item" data-act="open" data-id="${r.id}">
          <span class="item-top"><b>${h(r.car.model)}</b>${tag(level(r))}</span>
          <span class="soft">${h(r.car.plate)} · ${h(t(r.tank.fuel))} · ${h(r.tank.serial)}</span>
          <span>${h(t("deadline"))} ${h(date(r.due.expiry))}${isCurrent(r) ? ` <span class="soft">(${h(away(R.status(r.due.expiry, TODAY).days))})</span>` : ""}</span>
        </button></li>`).join("")}</ul>`
      : `<p class="soft">${h(t("none"))}</p>`;
  }
  const listPage = () => `<div class="head"><div><h1>${h(t("tanksTitle"))}</h1><p class="soft">${h(t("tanksLead"))}</p></div>
      <button class="primary" data-act="new">${h(t("record"))}</button></div>
    <label class="search"><span class="vh">${h(t("search"))}</span><input id="q" type="search" value="${h(query)}" placeholder="${h(t("search"))}" autocomplete="off"></label>
    <div id="results">${list()}</div>`;

  const tankRows = (r) => [
    [t("maker"), h(r.tank.maker)], [t("approval"), h(r.tank.approval)], [t("serial"), h(r.tank.serial)],
    [t("capacity"), h(r.tank.capacity)], [t("code"), `<span class="mono">${h(r.code)}</span><small>${h(t("codeHint"))}</small>`],
  ];
  function dueCard(r) {
    const s = R.status(r.due.expiry, TODAY);
    return `<section class="panel due ${s.level}"><div class="item-top"><span class="soft">${h(t("deadline"))}</span>${tag(level(r))}</div>
      <p class="big">${h(date(r.due.expiry))}</p><p class="soft">${h(t(r.tank.fuel))} · ${h(away(s.days))}</p>${gauge(r)}
      <h3>${h(t("whyTitle"))}</h3>${why(r.due)}</section>`;
  }
  function messageText(r) {
    const s = R.status(r.due.expiry, TODAY);
    return t(s.level === "over" ? "msgOver" : "msgBody", { fuel: t(r.tank.fuel), car: r.car.model, plate: r.car.plate, date: date(r.due.expiry), who: WHO });
  }
  function detailPage() {
    const r = records.find((x) => x.id === page.id);
    const l = level(r);
    return `<button class="link" data-act="list">‹ ${h(t("back"))}</button>
      <h1>${h(r.car.model)}</h1><p class="soft">${h(r.car.plate)} · <span class="mono">${h(r.car.vin)}</span></p>
      ${l === "past" ? `<p>${tag("past")}</p>` : dueCard(r)}
      ${l === "over" || l === "soon" ? `<section class="panel"><h2>${h(t("message"))}</h2><p class="soft">${h(t("messageHint"))}</p>
        <p class="quote">${h(messageText(r))}</p><div class="actions"><button data-act="copy" data-id="${r.id}">${h(t("copy"))}</button>
        ${r.tank.fuel === "lpg" ? `<button class="primary" data-act="replace" data-id="${r.id}">${h(t("replace"))}</button>` : ""}</div></section>` : ""}
      <section class="panel"><h2>${h(t("tank"))}</h2>${rows(tankRows(r))}
      <p class="soft">${h(evName(r))} · ${h(t("signedBy"))} ${h(WHO)} ${h(t("on"))} ${h(date(r.date))}</p></section>`;
  }

  function blank(op) {
    return { op: op || "replaced", which: "factory", fuel: "lpg", vin: "", plate: "", model: "", km: "", maker: "", approval: "", serial: "", capacity: "", registration: "", inspection: "", fitting: TODAY, tag: "" };
  }
  const originOf = (f) => (f.op === "replaced" ? "replacement" : f.op === "new" ? "retrofit" : f.which);
  const dateField = (f) => (f.fuel === "cng" ? "tag" : { factory: "registration", retrofit: "inspection", replacement: "fitting" }[originOf(f)]);
  const formDue = (f) => R.deadline(f.fuel, originOf(f), f);

  function field(name, o) {
    o = o || {};
    const e = errors[name], hint = o.hint ? `<small id="${name}-h">${h(o.hint)}</small>` : "";
    return `<label class="${o.wide ? "wide" : ""}"><span>${h(t(name))}</span>
      <input name="${name}" value="${h(form[name])}" type="${o.type || "text"}" ${o.mode ? `inputmode="${o.mode}"` : ""} ${o.max ? `max="${o.max}"` : ""} autocomplete="off"
        ${e ? 'aria-invalid="true"' : ""} aria-describedby="${name}-h ${name}-e">${hint}<small class="err" id="${name}-e">${e ? h(t(e)) : ""}</small></label>`;
  }
  const choice = (name, options) => `<div class="choices" role="radiogroup">${options.map(([v, k]) =>
    `<label class="choice"><input type="radio" name="${name}" value="${v}" ${form[name] === v ? "checked" : ""}><span>${h(t(k))}</span></label>`).join("")}</div>`;
  function calc() {
    const due = formDue(form);
    return due ? `<p class="big">${h(date(due.expiry))}</p>${why(due)}` : `<p class="soft">${h(t("calcEmpty"))}</p>`;
  }
  function formPage() {
    const d = dateField(form);
    return `<button class="link" data-act="list">‹ ${h(t("back"))}</button><h1>${h(t("record"))}</h1>
      <form id="f" novalidate>
      <section class="panel"><h2>${h(t("what"))}</h2>${choice("op", [["replaced", "opReplaced"], ["new", "opNew"], ["found", "opFound"]])}</section>
      <section class="panel"><div class="item-top"><h2>${h(t("car"))}</h2><button type="button" class="link" data-act="fill">${h(t("fill"))}</button></div>
        <div class="grid">${field("vin", { wide: true, hint: t("vinHint") })}${field("model")}${field("plate")}${field("km", { mode: "numeric" })}</div></section>
      <section class="panel"><h2>${h(t("tank"))}</h2><h3>${h(t("fuel"))}</h3>${choice("fuel", [["lpg", "lpg"], ["cng", "cng"]])}
        <div class="grid">${field("maker")}${field("approval")}${field("serial", { hint: t("serialHint") })}${field("capacity", { mode: "numeric" })}</div>
        ${form.fuel === "lpg" ? `<p class="soft">${h(t("plateNote"))}</p>` : ""}
        ${form.op === "found" && form.fuel === "lpg" ? `<h3>${h(t("which"))}</h3>${choice("which", [["factory", "factory"], ["retrofit", "retrofit"], ["replacement", "replacement"]])}` : ""}
        <div class="grid">${field(d, { type: "date", max: d === "tag" ? "" : TODAY })}</div></section>
      <section class="panel calc"><h2>${h(t("calc"))}</h2><div id="calc" aria-live="polite">${calc()}</div></section>
      <div class="actions"><button class="primary" type="submit">${h(t("review"))}</button></div></form>`;
  }
  function check(f) {
    const e = {};
    const d = dateField(f);
    for (const k of ["vin", "model", "plate", "km", "maker", "approval", "serial", "capacity", d]) if (!String(f[k]).trim()) e[k] = "errRequired";
    if (!e.vin) { const p = R.vinProblem(f.vin); if (p) e.vin = p === "length" ? "errVinLength" : "errVinLetters"; }
    for (const k of ["km", "capacity"]) if (!e[k] && !/^\d{1,7}$/.test(String(f[k]).replace(/[.\s]/g, ""))) e[k] = "errRequired";
    if (!e[d]) { if (!R.parse(f[d])) e[d] = "errDate"; else if (d !== "tag" && f[d] > TODAY) e[d] = "errFuture"; }
    return e;
  }
  function reviewPage() {
    const f = form, due = formDue(f), code = R.demoTankCode(f.approval, f.serial), vin = R.normalize(f.vin);
    const other = elsewhere(code, vin), cur = byCar(vin)[0], same = f.op !== "found" && cur && cur.code === code;
    const stop = other ? t("conflict", { car: other.car.model + ", " + other.car.plate }) : same ? t("sameTank") : "";
    return `<h1>${h(t("reviewTitle"))}</h1>
      ${stop ? `<p class="msg over" role="alert">${h(stop)}</p>` : ""}
      <section class="panel"><h2>${h(t({ replaced: "opReplaced", new: "opNew", found: "opFound" }[f.op]))}</h2>
      ${rows([[t("vin"), `<span class="mono">${h(R.normalize(f.vin))}</span>`], [t("model"), h(f.model)], [t("plate"), h(f.plate)], [t("km"), h(number(+String(f.km).replace(/[.\s]/g, "")))],
        [t("fuel"), h(t(f.fuel))], [t("maker"), h(f.maker)], [t("approval"), h(f.approval)], [t("serial"), h(f.serial)], [t("capacity"), h(f.capacity)]])}</section>
      <section class="panel calc"><h2>${h(t("calc"))}</h2><p class="big">${h(date(due.expiry))}</p>${why(due)}</section>
      <p class="msg soon">${h(t("forever"))}</p>
      <div class="actions"><button data-act="edit">${h(t("edit"))}</button><button class="primary" data-act="sign" ${stop ? "disabled" : ""}>${h(t("sign"))}</button></div>`;
  }

  function ownerPage() {
    const cars = [...new Map(records.map((r) => [r.car.vin, r.car])).values()];
    const all = byCar(ownerVin), cur = all[0];
    const docBy = cur && cur.op === "replaced" ? R.addDays(cur.dates.fitting || cur.date, R.DOCUMENT_DAYS) : null;
    return `<div class="head"><div><p class="soft">${h(t("myCar"))}</p><h1>${h(cur ? cur.car.model : "")}</h1><p class="soft">${h(cur ? cur.car.plate : "")}</p></div>
      <label class="pick"><span>${h(t("ownerPick"))}</span><select id="pick">${cars.map((c) => `<option value="${h(c.vin)}" ${c.vin === ownerVin ? "selected" : ""}>${h(c.model)} · ${h(c.plate)}</option>`).join("")}</select></label></div>
      ${!cur ? `<p>${h(t("empty"))}</p>` : `
      ${docBy && docBy >= TODAY ? `<section class="msg soon"><b>${h(t("docTitle", { date: date(docBy) }))}</b><p>${h(t("docBody"))}</p></section>` : ""}
      ${dueCard(cur)}
      <section class="panel"><h2>${h(t("tankNow"))}</h2>${rows(tankRows(cur))}</section>
      <section class="panel"><h2>${h(t("history"))}</h2><ol class="story">${all.map((r) => `<li><b>${h(evName(r))}</b>
        <span class="soft">${h(date(r.date))} · ${h(number(r.car.km))} km · ${h(WHO)}</span><span>${h(t(r.tank.fuel))} · ${h(r.tank.maker)} · ${h(r.tank.serial)}</span>
        <span class="seal">✓ ${h(t("sealed"))}</span></li>`).join("")}</ol></section>`}
      <p class="soft">${h(t("disclaimer"))}</p>`;
  }

  const root = document.getElementById("app");
  function render(focusTop) {
    document.documentElement.lang = lang;
    const body = role === "owner" ? ownerPage() : { list: listPage, detail: detailPage, form: formPage, review: reviewPage }[page.name]();
    root.innerHTML = `<p class="demo">${h(t("banner"))}</p>
      <header class="top"><span class="logo">Tank<b>Trace</b></span>
        <div class="seg" role="group" aria-label="${h(t("view"))}">${["installer", "owner"].map((r) => `<button data-act="role" data-v="${r}" aria-pressed="${role === r}">${h(t(r))}</button>`).join("")}</div>
        <button class="lang" data-act="lang" lang="${lang === "it" ? "en" : "it"}">${lang === "it" ? "English" : "Italiano"}</button></header>
      <main tabindex="-1">${flash ? `<p class="msg ok" role="status">${h(t(flash))}</p>` : ""}${body}</main>
      <footer class="soft">${h(t("foot"))}</footer>`;
    flash = "";
    if (focusTop) { scrollTo(0, 0); root.querySelector("main").focus({ preventScroll: true }); }
  }
  const go = (p) => { page = p; render(true); };

  root.addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-act]");
    if (!b) return;
    const act = b.dataset.act, r = records.find((x) => x.id === +b.dataset.id);
    if (act === "lang") { lang = lang === "it" ? "en" : "it"; render(); }
    else if (act === "role") { role = b.dataset.v; render(true); }
    else if (act === "list") go({ name: "list" });
    else if (act === "open") go({ name: "detail", id: r.id });
    else if (act === "new") { form = blank(); errors = {}; go({ name: "form" }); }
    else if (act === "replace") { form = Object.assign(blank("replaced"), { vin: r.car.vin, plate: r.car.plate, model: r.car.model, km: String(r.car.km) }); errors = {}; go({ name: "form" }); }
    else if (act === "fill") {
      const c = CARS[0];
      Object.assign(form, { vin: c.vin, plate: c.plate, model: c.model, km: "128400", maker: "Serbatoi Esempio", approval: "E99 67R-01 00009", serial: "DEMO-10009", capacity: "42" });
      errors = {}; render();
    }
    else if (act === "edit") go({ name: "form" });
    else if (act === "copy") {
      const done = () => { b.textContent = t("copied"); };
      if (navigator.clipboard) navigator.clipboard.writeText(messageText(r)).then(done, () => {});
    }
    else if (act === "sign") {
      const f = form, vin = R.normalize(f.vin);
      const d = dateField(f);
      add({ op: f.op, origin: originOf(f), date: TODAY, dates: { [d]: f[d] },
        car: { vin, plate: f.plate.trim(), model: f.model.trim(), km: +String(f.km).replace(/[.\s]/g, "") },
        tank: { fuel: f.fuel, maker: f.maker.trim(), approval: f.approval.trim(), serial: f.serial.trim(), capacity: +String(f.capacity).replace(/[.\s]/g, "") } });
      ownerVin = vin; form = null; flash = "saved"; go({ name: "detail", id: records.length });
    }
  });
  root.addEventListener("input", (ev) => {
    const el = ev.target;
    if (el.id === "q") { query = el.value; document.getElementById("results").innerHTML = list(); return; }
    if (!form || !el.name) return;
    form[el.name] = el.value;
    if (el.type === "radio") { render(); const same = root.querySelector(`input[name="${el.name}"]:checked`); if (same) same.focus(); return; }
    document.getElementById("calc").innerHTML = calc();
  });
  root.addEventListener("change", (ev) => { if (ev.target.id === "pick") { ownerVin = ev.target.value; render(); } });
  root.addEventListener("submit", (ev) => {
    ev.preventDefault();
    errors = check(form);
    const first = Object.keys(errors)[0];
    if (!first) return go({ name: "review" });
    render();
    root.querySelector('[aria-invalid="true"]').focus();
  });
  render();
})();
