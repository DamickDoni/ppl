// Gewichte und Sätze bleiben nur in diesem Browser (localStorage).
const store = {
  get(k) { try { return localStorage.getItem("ppl:" + k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem("ppl:" + k, v); return true; } catch { return false; } }
};

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

// Bilder, Anleitung und Gewicht einer Variante (Maschine, Alternative oder Freihantel).
function variant(v) {
  const pics = el("div", { className: "pics" }, ...(v.photos ?? [[`${v.id}-start`, "Start"], [`${v.id}-peak`, "Ende"]]).map(([file, label]) =>
    el("figure", {},
      el("img", { src: `img/${file}.webp`, alt: `${v.name} – ${label}`, loading: "lazy" }),
      el("figcaption", { textContent: label }))));

  // Textfeld statt type="number": so bleibt "22,5" erhalten.
  const weight = el("input", { type: "text", inputMode: "decimal", maxLength: 7, value: store.get(v.id + ":kg") ?? "" });
  const saved = el("span", { className: "saved" });
  weight.addEventListener("input", () => {
    saved.textContent = store.set(v.id + ":kg", weight.value) ? "✓ gespeichert" : "nicht gespeichert (Browser blockiert)";
  });

  return el("div", {},
    el("h3", { textContent: v.name }),
    pics,
    el("p", { textContent: v.how }),
    el("label", {}, weight, " kg"), " ", saved);
}

function card(ex) {
  // Index 1 bleibt Freihantel, damit eine gespeicherte Auswahl gültig bleibt.
  const panels = [variant(ex), variant(ex.free), variant(ex.alt)];
  const choices = ["Standard", "Freihantel", "Alternative"].map((label, i) => {
    const b = el("button", { type: "button", textContent: label });
    b.addEventListener("click", () => choose(i));
    return b;
  });
  function choose(index) {
    panels.forEach((p, i) => (p.hidden = i !== index));
    choices.forEach((b, i) => (b.ariaPressed = i === index));
    store.set(ex.id + ":variant", index);
  }
  choose(Number(store.get(ex.id + ":variant")) || 0);

  const facts = el("dl", {}, ...[["Sätze × Wdh.", ex.sets], ["RPE", ex.rpe], ["Pause", ex.rest]].map(([k, v]) =>
    el("div", {}, el("dt", { textContent: k }), el("dd", { textContent: v }))));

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
    facts,
    el("div", { className: "switch" }, choices[0], choices[2], choices[1]),
    ...panels,
    el("div", { className: "log" }, "Sätze:", ...dots),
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
