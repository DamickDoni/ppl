// Gewichte und Sätze bleiben nur in diesem Browser (localStorage).
const store = {
  get(k) { try { return localStorage.getItem("ppl:" + k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem("ppl:" + k, v); } catch {} }
};

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function card(ex) {
  const pics = el("div", { className: "pics" }, ...[["start", "Start"], ["peak", "Ende"]].map(([file, label]) =>
    el("figure", {},
      el("img", { src: `img/${ex.id}-${file}.webp`, alt: `${ex.name} – ${label}`, loading: "lazy" }),
      el("figcaption", { textContent: label }))));

  const facts = el("dl", {}, ...[["Sätze × Wdh.", ex.sets], ["RPE", ex.rpe], ["Pause", ex.rest]].map(([k, v]) =>
    el("div", {}, el("dt", { textContent: k }), el("dd", { textContent: v }))));

  const weight = el("input", { type: "number", inputMode: "decimal", min: 0, step: 0.5, value: store.get(ex.id + ":kg") ?? "" });
  weight.addEventListener("input", () => store.set(ex.id + ":kg", weight.value));

  const dots = Array.from({ length: ex.maxSets }, (_, i) => {
    const b = el("button", { type: "button", className: "set", textContent: i + 1, ariaLabel: `Satz ${i + 1} erledigt` });
    const key = `${ex.id}:set${i}`;
    b.ariaPressed = store.get(key) === "1";
    b.addEventListener("click", () => {
      const done = b.ariaPressed !== "true";
      b.ariaPressed = done;
      store.set(key, done ? "1" : "0");
    });
    return b;
  });

  const sources = el("p", { className: "src" }, "Quellen: ");
  ex.links.forEach((url, i) => sources.append(
    el("a", { href: url, target: "_blank", rel: "noopener", textContent: `[${i + 1}]` }), " "));

  return el("article", {},
    el("h2", { textContent: ex.name }),
    pics, facts,
    el("p", { textContent: ex.how }),
    el("div", { className: "log" }, el("label", {}, weight, " kg"), ...dots),
    ...(ex.links.length ? [sources] : []));
}

const tabs = document.getElementById("tabs");
const main = document.getElementById("main");

for (const day of PLAN) {
  const reset = el("button", { type: "button", className: "reset", textContent: "Sätze zurücksetzen" });
  const section = el("section", { id: "day-" + day.key },
    el("div", { className: "grid" }, ...day.exercises.map(card)), reset);
  reset.addEventListener("click", () => {
    day.exercises.forEach(ex => { for (let i = 0; i < ex.maxSets; i++) store.set(`${ex.id}:set${i}`, "0"); });
    section.querySelectorAll(".set").forEach(b => (b.ariaPressed = false));
  });
  main.append(section);

  const tab = el("button", { type: "button", textContent: day.title });
  tab.dataset.key = day.key;
  tab.addEventListener("click", () => { location.hash = day.key; scrollTo(0, 0); });
  tabs.append(tab);
}

function show() {
  const wanted = location.hash.slice(1) || store.get("day");
  const key = PLAN.some(d => d.key === wanted) ? wanted : PLAN[0].key;
  PLAN.forEach(d => (document.getElementById("day-" + d.key).hidden = d.key !== key));
  [...tabs.children].forEach(t => (t.ariaPressed = t.dataset.key === key));
  store.set("day", key);
}
addEventListener("hashchange", show);
show();
