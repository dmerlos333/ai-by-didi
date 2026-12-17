const $ = (s) => document.querySelector(s);
const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";

// ---------- Profiles: each person has their own progress, code and language on this device ----------
const LS = localStorage;
const readJSON = (k, d) => { try { const v = JSON.parse(LS.getItem(k)); return v ?? d; } catch { return d; } };
let profiles = readJSON("profiles", []);
let activeId = LS.getItem("activeProfile");
const saveProfiles = () => LS.setItem("profiles", JSON.stringify(profiles));
const K = (k) => `p:${activeId}:${k}`;
(function initProfiles() {
  const keys = []; for (let i = 0; i < LS.length; i++) keys.push(LS.key(i));
  const legacy = keys.filter((k) => k === "progress" || k === "lang" || k.startsWith("code-"));
  if (!profiles.length && legacy.length) {
    // Data saved before profiles existed becomes the first profile.
    const id = "p" + Date.now().toString(36);
    profiles = [{ id, name: "Didi" }]; saveProfiles();
    legacy.forEach((k) => LS.setItem(`p:${id}:${k}`, LS.getItem(k)));
    activeId = id;
  }
  if (!profiles.length) activeId = null;
  else if (!profiles.some((p) => p.id === activeId)) activeId = profiles[0].id;
  if (activeId) LS.setItem("activeProfile", activeId);
})();

let lang = (activeId ? LS.getItem(K("lang")) : LS.getItem("lang")) || "es";
let progress = activeId ? readJSON(K("progress"), {}) : {};
const IDX = { es: 0, fr: 1, en: 2 };
// Missing translations fall back to Spanish (index 0).
const L = (a) => (Array.isArray(a) ? a[IDX[lang]] || a[0] : a);
const t = (k) => UI[k][lang];
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const save = () => LS.setItem(K("progress"), JSON.stringify(progress));
const P = (a) => a[IDX[lang]]; // pick a [es, fr, en] string

// Merge translation files (tr-*.js) into the lesson objects. Spanish stays as the base.
function applyTranslations() {
  for (const lg of ["fr", "en"]) {
    const i = IDX[lg];
    for (const [id, tr] of Object.entries(TR[lg])) {
      const l = LESSONS.find((x) => x.id === id);
      if (!l) { console.warn("translation for unknown lesson", id); continue; }
      if (tr.title) { l.title = Array.isArray(l.title) ? l.title : [l.title, "", ""]; l.title[i] = tr.title; }
      if (tr.body && l.body) l.body[i] = tr.body;
      if (tr.quiz && l.quiz) {
        const qs = Array.isArray(l.quiz) ? l.quiz : [l.quiz];
        tr.quiz.forEach((tq, k) => {
          const q = qs[k]; if (!q) return;
          q.q[i] = tq.q; tq.o.forEach((o, j) => { if (q.o[j]) q.o[j][i] = o; }); if (q.e) q.e[i] = tq.e;
        });
      }
    }
  }
}
applyTranslations();

// ---------- Python in the browser (Pyodide, loaded lazily) ----------
let pyPromise;
function getPy() {
  pyPromise ??= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = PYODIDE + "pyodide.js";
    s.onload = async () => resolve(await loadPyodide({ indexURL: PYODIDE }));
    s.onerror = reject;
    document.head.appendChild(s);
  });
  return pyPromise;
}

async function runExercise(ex, code, out) {
  out.className = "out"; out.textContent = t("loading");
  const py = await getPy();
  await py.loadPackagesFromImports(code + "\n" + ex.test);
  let log = "";
  py.setStdout({ batched: (s) => (log += s + "\n") });
  py.setStderr({ batched: (s) => (log += s + "\n") });
  const g = py.globals.get("dict")();
  const lastLine = (e) => String(e.message).trim().split("\n").pop();
  try {
    await py.runPythonAsync(code, { globals: g });
  } catch (e) {
    out.className = "out bad"; out.textContent = `${t("error")}\n${lastLine(e)}`; return false;
  }
  try {
    await py.runPythonAsync(ex.test, { globals: g });
    out.className = "out ok"; out.textContent = `${t("passed")}\n${log}`; return true;
  } catch (e) {
    out.className = "out bad"; out.textContent = `${t("failed")} ${lastLine(e)}\n${log}`; return false;
  }
}

// ---------- Interactive widgets (used inside lesson bodies via <div data-widget="name">) ----------
const WIDGETS = {
  // Next-token probabilities and temperature.
  temp(el) {
    const names = [["París", "Paris", "Paris"], ["Lyon", "Lyon", "Lyon"], ["una", "une", "a"], ["Marsella", "Marseille", "Marseille"], ["la", "la", "the"]];
    const C = [6, 2.5, 2, 1.5, 1].map((l, i) => [P(names[i]), l]);
    const phrase = P(['"La capital de Francia es ___"', '« La capitale de la France est ___ »', '"The capital of France is ___"']);
    const notes = {
      low: ["Temperature baja: casi siempre elige el más probable. Respuestas estables y repetibles.", "Temperature basse : choisit presque toujours le plus probable. Réponses stables et reproductibles.", "Low temperature: almost always picks the most likely token. Stable, repeatable answers."],
      high: ["Temperature alta: las opciones poco probables ganan peso. Más variedad, más riesgo de decir tonterías.", "Temperature haute : les options peu probables gagnent du poids. Plus de variété, plus de risque de dire n'importe quoi.", "High temperature: unlikely options gain weight. More variety, more risk of nonsense."],
      mid: ["Temperature media: equilibrio entre estabilidad y variedad.", "Temperature moyenne : équilibre entre stabilité et variété.", "Medium temperature: a balance between stability and variety."],
    };
    el.innerHTML = `<b>${phrase}</b><div class="bars"></div>
      <label>Temperature: <b class="tv"></b><input type="range" min="0.2" max="3" step="0.1" value="1"></label>
      <p class="muted note"></p>`;
    const inp = el.querySelector("input"), bars = el.querySelector(".bars"), tv = el.querySelector(".tv"), note = el.querySelector(".note");
    const draw = () => {
      const T = +inp.value, e = C.map(([, l]) => Math.exp(l / T)), s = e.reduce((a, b) => a + b);
      tv.textContent = T.toFixed(1);
      bars.innerHTML = C.map(([n], i) => {
        const p = (e[i] / s) * 100;
        return `<div class="brow"><span>${n}</span><i style="width:${Math.max(p, 0.5)}%"></i><b>${p.toFixed(1)}%</b></div>`;
      }).join("");
      note.textContent = P(T < 0.8 ? notes.low : T > 1.5 ? notes.high : notes.mid);
    };
    inp.oninput = draw; draw();
  },
  // Gradient descent on a one-parameter model: price = w * square meters.
  gd(el) {
    const xs = [30, 50, 80], ys = [90, 150, 240];
    const grad = (w) => xs.reduce((a, x, i) => a + 2 * (w * x - ys[i]) * x, 0) / 3;
    const loss = (w) => xs.reduce((a, x, i) => a + (w * x - ys[i]) ** 2, 0) / 3;
    const fmt = (v) => (Math.abs(v) >= 1e6 ? v.toExponential(2) : v.toFixed(2));
    let w, hist, lr;
    const S = {
      price: ["Precio real (mil €)", "Prix réel (k€)", "Real price (k€)"],
      model: ["Modelo: <code>precio = w × m²</code>. El modelo empieza con <code>w = 0</code> (no sabe nada).", "Modèle : <code>prix = w × m²</code>. Le modèle commence avec <code>w = 0</code> (il ne sait rien).", "Model: <code>price = w × m²</code>. The model starts with <code>w = 0</code> (it knows nothing)."],
      small: ["(pequeño)", "(petit)", "(small)"], high: ["(alto)", "(élevé)", "(high)"], toohigh: ["(demasiado alto)", "(trop élevé)", "(too high)"],
      step1: ["1 paso", "1 pas", "1 step"], step10: ["10 pasos", "10 pas", "10 steps"], reset: ["Reiniciar", "Réinitialiser", "Reset"],
      diverge: ["💥 Diverge: cada paso es peor que el anterior.", "💥 Diverge : chaque pas est pire que le précédent.", "💥 Diverges: every step is worse than the previous one."],
      learned: ["✅ Aprendió la regla oculta: 3 mil € por m².", "✅ Règle cachée apprise : 3 k€ par m².", "✅ Learned the hidden rule: 3k€ per m²."],
      osc: ["↔ Oscila: se pasa de largo en cada paso.", "↔ Oscille : dépasse la cible à chaque pas.", "↔ Oscillates: overshoots at every step."],
    };
    el.innerHTML = `<table><tr><th>m²</th><th>${P(S.price)}</th></tr>
      ${xs.map((x, i) => `<tr><td>${x}</td><td>${ys[i]}</td></tr>`).join("")}</table>
      <p>${P(S.model)}</p>
      <div class="row"><label>Learning rate <select>
        <option value="0.0001">0.0001 ${P(S.small)}</option><option value="0.0003">0.0003 ${P(S.high)}</option><option value="0.001">0.001 ${P(S.toohigh)}</option>
      </select></label><button data-n="1">${P(S.step1)}</button><button data-n="10">${P(S.step10)}</button><button data-r="1">${P(S.reset)}</button></div>
      <div class="out"></div>`;
    const sel = el.querySelector("select"), out = el.querySelector(".out");
    const reset = () => { w = 0; hist = [0]; lr = +sel.value; draw(); };
    const draw = () => {
      const n = hist.length - 1, l = loss(w);
      let msg = "";
      if (Math.abs(w) > 100) msg = P(S.diverge);
      else if (l < 1) msg = P(S.learned);
      else if (n >= 3 && (hist[n] - hist[n - 1]) * (hist[n - 1] - hist[n - 2]) < 0) msg = P(S.osc);
      const lab = P([["Pasos", "Predicción para 50 m²", "real", "Historial de w"], ["Pas", "Prédiction pour 50 m²", "réel", "Historique de w"], ["Steps", "Prediction for 50 m²", "real", "History of w"]]);
      out.textContent = `${lab[0]}: ${n}\nw = ${fmt(w)}\nloss = ${fmt(l)}\n${lab[1]}: ${fmt(w * 50)} k€ (${lab[2]}: 150)\n${lab[3]}: ${hist.slice(-10).map(fmt).join(" → ")}\n${msg}`;
    };
    el.onclick = (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.r) return reset();
      for (let i = 0; i < +b.dataset.n; i++) { w -= lr * grad(w); hist.push(w); }
      draw();
    };
    sel.onchange = reset; reset();
  },
  // Cosine similarity as the angle between two vectors.
  cos(el) {
    el.innerHTML = `<svg viewBox="-110 -100 220 110" style="width:100%;max-width:360px;background:var(--code);border-radius:10px">
      <line x1="0" y1="0" x2="90" y2="0" stroke="currentColor" stroke-width="3"/><text x="94" y="4" font-size="11" fill="currentColor">A</text>
      <line class="vb" x1="0" y1="0" x2="90" y2="0" stroke="var(--accent)" stroke-width="3"/><text class="vt" font-size="11" fill="var(--accent)">B</text></svg>
      <label>${P(["Ángulo entre A y B", "Angle entre A et B", "Angle between A and B"])}: <b class="av"></b>°<input type="range" min="0" max="180" step="5" value="30"></label><div class="out"></div>`;
    const inp = el.querySelector("input"), vb = el.querySelector(".vb"), vt = el.querySelector(".vt"), av = el.querySelector(".av"), out = el.querySelector(".out");
    const M = {
      same: ["Casi la misma dirección: textos con el mismo significado.", "Presque la même direction : textes de même sens.", "Almost the same direction: texts with the same meaning."],
      close: ["Direcciones parecidas: temas relacionados.", "Directions proches : sujets liés.", "Similar directions: related topics."],
      perp: ["Perpendiculares: sin relación entre sí.", "Perpendiculaires : sans rapport entre eux.", "Perpendicular: unrelated."],
      opp: ["Direcciones opuestas: significados contrarios.", "Directions opposées : sens contraires.", "Opposite directions: opposite meanings."],
      weak: ["Poca relación.", "Peu de rapport.", "Weak relation."],
    };
    const draw = () => {
      const a = +inp.value, r = (a * Math.PI) / 180, c = Math.cos(r);
      vb.setAttribute("x2", 90 * Math.cos(r)); vb.setAttribute("y2", -90 * Math.sin(r));
      vt.setAttribute("x", 90 * Math.cos(r) + 4); vt.setAttribute("y", -90 * Math.sin(r));
      av.textContent = a;
      const m = c > 0.95 ? M.same : c > 0.5 ? M.close : c > -0.1 && c < 0.1 ? M.perp : c <= -0.5 ? M.opp : M.weak;
      out.textContent = `${P(["Similitud coseno", "Similarité cosinus", "Cosine similarity"])} = cos(${a}°) = ${c.toFixed(3)}\n${P(m)}`;
    };
    inp.oninput = draw; draw();
  },
  // Accuracy vs precision vs recall on an imbalanced problem.
  metrics(el) {
    const N = 1000, REAL = 10;
    const S = {
      intro: [`Una línea de producción prueba ${N} equipos. Solo <b>${REAL}</b> están realmente defectuosos. Ajusta cómo se comporta el detector:`, `Une chaîne de production teste ${N} appareils. Seuls <b>${REAL}</b> sont réellement défectueux. Réglez le comportement du détecteur :`, `A production line tests ${N} units. Only <b>${REAL}</b> are actually faulty. Adjust how the detector behaves:`],
      alwaysOk: ["Siempre dice «OK»", "Dit toujours « OK »", "Always says “OK”"], alarmist: ["Alarmista", "Alarmiste", "Alarmist"], balanced: ["Equilibrado", "Équilibré", "Balanced"],
      tp: ["Defectos detectados (TP)", "Défauts détectés (TP)", "Faults detected (TP)"], fp: ["Falsas alarmas (FP)", "Fausses alarmes (FP)", "False alarms (FP)"],
      nodata: ["— (sin datos)", "— (pas de données)", "— (no data)"],
      head: [["Real: defecto", "Real: bueno", "Dijo defecto", "Dijo OK"], ["Réel : défaut", "Réel : bon", "Dit défaut", "Dit OK"], ["Real: fault", "Real: good", "Said fault", "Said OK"]],
    };
    el.innerHTML = `<p>${P(S.intro)}</p>
      <div class="row"><button data-p="0,0">${P(S.alwaysOk)}</button><button data-p="10,100">${P(S.alarmist)}</button><button data-p="6,1">${P(S.balanced)}</button></div>
      <label>${P(S.tp)}: <b class="a"></b><input type="range" id="tp" min="0" max="${REAL}" value="8"></label>
      <label>${P(S.fp)}: <b class="b"></b><input type="range" id="fp" min="0" max="100" value="20"></label><div class="out"></div>`;
    const tp = el.querySelector("#tp"), fp = el.querySelector("#fp"), out = el.querySelector(".out");
    const pct = (v) => (v == null ? P(S.nodata) : (v * 100).toFixed(1) + " %");
    const draw = () => {
      const TP = +tp.value, FP = +fp.value, FN = REAL - TP, TN = N - REAL - FP, h = P(S.head);
      el.querySelector(".a").textContent = TP; el.querySelector(".b").textContent = FP;
      const acc = (TP + TN) / N, prec = TP + FP ? TP / (TP + FP) : null, rec = TP / REAL;
      const f1 = prec != null && prec + rec ? (2 * prec * rec) / (prec + rec) : null;
      out.textContent = `${"".padEnd(16)}${h[0].padEnd(16)}${h[1]}\n${h[2].padEnd(16)}${String(TP).padEnd(16)}${FP}\n${h[3].padEnd(16)}${String(FN).padEnd(16)}${TN}\n\nAccuracy:  ${pct(acc)}\nPrecision: ${pct(prec)}\nRecall:    ${pct(rec)}\nF1:        ${pct(f1)}`;
    };
    el.onclick = (e) => { const b = e.target.closest("button[data-p]"); if (!b) return; [tp.value, fp.value] = b.dataset.p.split(","); draw(); };
    tp.oninput = fp.oninput = draw; draw();
  },
  // Train vs validation loss as training goes on: shows overfitting and the best stopping point.
  curves(el) {
    const tr = (e) => 0.05 + 2.0 * Math.exp(-e / 12);
    const va = (e) => 0.3 + 1.7 * Math.exp(-e / 10) + 0.0004 * e * e;
    const E = 60, W = 300, H = 140;
    let best = 0; for (let e = 1; e <= E; e++) if (va(e) < va(best || 1)) best = e;
    const pts = (f, n) => Array.from({ length: n + 1 }, (_, e) => `${(e / E) * W},${H - (f(e) / 2.2) * H}`).join(" ");
    el.innerHTML = `<svg viewBox="-4 -4 ${W + 8} ${H + 8}" style="width:100%;background:var(--code);border-radius:10px">
      <polyline class="t" fill="none" stroke="var(--accent)" stroke-width="2.5"/><polyline class="v" fill="none" stroke="#d97706" stroke-width="2.5"/>
      <line class="m" y1="0" y2="${H}" stroke="var(--muted)" stroke-dasharray="4"/></svg>
      <p class="muted"><span style="color:var(--accent)">━ ${P(["entrenamiento", "entraînement", "training"])}</span> &nbsp; <span style="color:#d97706">━ ${P(["validación", "validation", "validation"])}</span></p>
      <label>${P(["Épocas entrenadas", "Époques entraînées", "Epochs trained"])}: <b class="ev"></b><input type="range" min="1" max="${E}" value="10"></label><div class="out"></div>`;
    const inp = el.querySelector("input"), out = el.querySelector(".out");
    const draw = () => {
      const n = +inp.value;
      el.querySelector(".t").setAttribute("points", pts(tr, n)); el.querySelector(".v").setAttribute("points", pts(va, n));
      const m = el.querySelector(".m"); m.setAttribute("x1", (n / E) * W); m.setAttribute("x2", (n / E) * W);
      el.querySelector(".ev").textContent = n;
      const lab = P([["Loss entrenamiento", "Loss validación", "Mejor momento para parar (validación mínima): época"], ["Loss entraînement", "Loss validation", "Meilleur moment pour s'arrêter (validation minimale) : époque"], ["Training loss", "Validation loss", "Best time to stop (minimum validation): epoch"]]);
      const msg = n < best - 3
        ? P(["📉 Aún aprendiendo: ambas curvas bajan (todavía no hay overfitting).", "📉 Apprend encore : les deux courbes baissent (pas encore d'overfitting).", "📉 Still learning: both curves go down (no overfitting yet)."])
        : n > best + 3
        ? P([`⚠️ Overfitting: el entrenamiento mejora pero la validación empeora desde la época ${best}. Early stopping habría parado antes.`, `⚠️ Overfitting : l'entraînement s'améliore mais la validation empire depuis l'époque ${best}. L'early stopping se serait arrêté plus tôt.`, `⚠️ Overfitting: training improves but validation gets worse from epoch ${best}. Early stopping would have stopped earlier.`])
        : P(["✅ Zona óptima: la validación está en su mínimo.", "✅ Zone optimale : la validation est à son minimum.", "✅ Sweet spot: validation is at its minimum."]);
      out.textContent = `${lab[0]}: ${tr(n).toFixed(2)}\n${lab[1]}: ${va(n).toFixed(2)}\n${lab[2]} ${best}\n${msg}`;
    };
    inp.oninput = draw; draw();
  },
  // Memory needed just to hold a model's weights.
  mem(el) {
    el.innerHTML = `<div class="row"><label>${P(["Parámetros", "Paramètres", "Parameters"])} <select id="p">
      <option value="0.5">0,5 B</option><option value="3">3 B</option><option value="7" selected>7 B</option><option value="14">14 B</option><option value="70">70 B</option></select></label>
      <label>${P(["Precisión", "Précision", "Precision"])} <select id="b"><option value="2">16 bits (fp16)</option><option value="1">8 bits</option><option value="0.5" selected>4 bits (QLoRA)</option></select></label></div>
      <div class="out"></div>`;
    const p = el.querySelector("#p"), b = el.querySelector("#b"), out = el.querySelector(".out");
    const draw = () => {
      const gb = +p.value * +b.value;
      const fits = [16, 32, 64, 128].map((m) => `${gb * 1.2 <= m ? "✅" : "❌"} ${m} GB`).join("   ");
      out.textContent = P([`Solo los pesos: ${gb} GB\nEn memoria de equipo (margen del 20 % para contexto y sistema):\n${fits}`, `Poids seuls : ${gb} Go\nSur une machine (marge de 20 % pour le contexte et le système) :\n${fits}`, `Weights only: ${gb} GB\nOn a machine (20% margin for context and system):\n${fits}`]);
    };
    p.onchange = b.onchange = draw; draw();
  },
};

// ---------- Views ----------
function home() {
  const total = LESSONS.length;
  const done = LESSONS.filter((l) => progress[l.id]).length;
  let h = `<h1>${t("courseTitle")}</h1>
    <div class="card"><b>${t("progress")}</b>: ${done}/${total} ${t("lessons")}
    <div class="bar"><i style="width:${(done / total) * 100}%"></i></div></div>`;
  for (const b of BLOCKS) {
    const ls = LESSONS.filter((l) => String(l.block) === String(b.id));
    const bd = ls.filter((l) => progress[l.id]).length;
    h += `<h2 class="block-title">${L(b.title)} <span class="tag">${bd}/${ls.length}</span></h2>`;
    if (!ls.length) h += `<div class="card locked">${t("soon")}</div>`;
    for (const l of ls)
      h += `<a href="#/lesson/${l.id}"><div class="card row" style="justify-content:space-between">
        <span>${progress[l.id] ? "✅" : "▫️"} ${L(l.title)}</span><span class="tag">${l.min} ${t("min")}</span></div></a>`;
  }
  $("#app").innerHTML = h;
}

function lesson(id) {
  const l = LESSONS.find((x) => x.id === id);
  if (!l) return home();
  const ex = l.ex, key = K("code-" + l.id), next = LESSONS[LESSONS.indexOf(l) + 1];
  const doneLabel = () => (progress[l.id] ? `✅ ${t("completed")} · ${t("undo")}` : t("done"));
  let h = `<a href="#/">${t("back")}</a><h1>${L(l.title)}</h1>`;
  if (l.body && !l.body[IDX[lang]]) h += `<div class="callout warn">${t("esOnly")}</div>`;
  h += `<h2>${t("theory")}</h2>`;
  if (l.body) h += `<div class="prose">${L(l.body)}</div>`;
  else {
    h += `<p>${L(l.intro)}</p>`;
    if (l.code) h += `<pre><code>${esc(l.code)}</code></pre>`;
    if (l.qa) h += `<div class="callout">💡 ${L(l.qa)}</div>`;
  }
  const quizzes = l.quiz ? (Array.isArray(l.quiz) ? l.quiz : [l.quiz]) : [];
  if (quizzes.length) h += `<h2>${t("quiz")}</h2>`;
  quizzes.forEach((q, qi) => {
    h += `<div class="card" data-q="${qi}"><p>${L(q.q)}</p>` +
      q.o.map((o, i) => `<button class="opt" data-i="${i}">${L(o)}</button>`).join("") + `<p class="why muted"></p></div>`;
  });
  if (ex) h += `<h2>${t("exercise")}</h2><div class="card"><p>${L(ex.p)}</p>
    <textarea class="editor" id="code" spellcheck="false" autocapitalize="off" autocorrect="off"></textarea>
    <div class="row" style="margin-top:10px"><button class="primary" id="run">${t("run")}</button>
    <button id="reset">${t("reset")}</button></div><div class="out" id="out"></div>
    <details style="margin-top:10px"><summary>${t("solution")}</summary><pre><code>${esc(ex.sol)}</code></pre></details></div>`;
  h += `<div class="row"><button id="done" class="${progress[l.id] ? "on" : ""}">${doneLabel()}</button>
    <a href="#/"><button>${t("menu")}</button></a>
    ${next ? `<a href="#/lesson/${next.id}"><button>${t("next")} →</button></a>` : ""}</div>`;
  $("#app").innerHTML = h;

  document.querySelectorAll("[data-widget]").forEach((el) => { el.dataset.label = "🧪 " + t("interactive"); WIDGETS[el.dataset.widget]?.(el); });
  document.querySelectorAll(".card[data-q]").forEach((card) => {
    const q = quizzes[+card.dataset.q], why = card.querySelector(".why");
    card.querySelectorAll(".opt").forEach((b) => (b.onclick = () => {
      card.querySelectorAll(".opt").forEach((o) => o.classList.remove("ok", "bad"));
      const right = +b.dataset.i === q.a;
      b.classList.add(right ? "ok" : "bad");
      why.textContent = q.e ? (right ? "✅ " : "❌ ") + L(q.e) : "";
    }));
  });
  const setDone = (value) => {
    if (value) progress[l.id] = true; else delete progress[l.id];
    save();
    const b = $("#done"); b.textContent = doneLabel(); b.classList.toggle("on", !!value);
  };
  // The completed button is a toggle: tap again to unmark the lesson.
  $("#done").onclick = () => setDone(!progress[l.id]);
  if (!ex) return;
  const ed = $("#code");
  ed.value = localStorage.getItem(key) || ex.start;
  ed.addEventListener("input", () => localStorage.setItem(key, ed.value));
  ed.addEventListener("keydown", (e) => {
    if (e.key === "Tab") { e.preventDefault(); document.execCommand("insertText", false, "    "); }
  });
  $("#reset").onclick = () => { ed.value = ex.start; localStorage.removeItem(key); };
  $("#run").onclick = async (e) => {
    e.target.disabled = true;
    const ok = await runExercise(ex, ed.value, $("#out"));
    e.target.disabled = false;
    if (ok) setDone(true);
  };
}

function glossary() {
  let h = `<a href="#/">${t("back")}</a><h1>${t("glossary")}</h1><div class="card"><table>
    <tr><th>EN</th><th>ES</th><th>FR</th></tr>`;
  for (const [en, es, fr] of GLOSSARY) h += `<tr><td><b>${en}</b></td><td>${es}</td><td>${fr}</td></tr>`;
  h += `</table></div><h2>${t("term")}</h2>`;
  const di = { es: 3, fr: 4, en: 5 }[lang];
  for (const row of GLOSSARY) h += `<p><b>${row[0]}</b> — ${row[di]}</p>`;
  $("#app").innerHTML = h;
}

// ---------- Profile management ----------
const uid = () => "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
const lsKeys = () => { const a = []; for (let i = 0; i < LS.length; i++) a.push(LS.key(i)); return a; };
const doneCount = (id) => Object.keys(readJSON(`p:${id}:progress`, {})).length;
const meName = () => (profiles.find((p) => p.id === activeId) || {}).name;

function createProfile(name, langPref) {
  const id = uid();
  profiles.push({ id, name: (name.trim() || "—").slice(0, 30) });
  saveProfiles();
  LS.setItem(`p:${id}:lang`, langPref || lang);
  return id;
}
function switchProfile(id) {
  activeId = id; LS.setItem("activeProfile", id);
  lang = LS.getItem(K("lang")) || "es";
  progress = readJSON(K("progress"), {});
}
function exportData() {
  const prefix = `p:${activeId}:code-`, code = {};
  lsKeys().filter((k) => k.startsWith(prefix)).forEach((k) => (code[k.slice(prefix.length)] = LS.getItem(k)));
  return { app: "ai-by-didi", version: 1, name: meName(), lang, progress, code };
}
function importData(text) {
  const d = JSON.parse(text);
  if (d.app !== "ai-by-didi" || !d.progress || typeof d.progress !== "object") throw new Error("invalid backup");
  const id = createProfile(String(d.name || "Import"), ["es", "fr", "en"].includes(d.lang) ? d.lang : "es");
  const valid = Object.keys(d.progress).filter((k) => d.progress[k] === true && LESSONS.some((l) => l.id === k));
  LS.setItem(`p:${id}:progress`, JSON.stringify(Object.fromEntries(valid.map((k) => [k, true]))));
  for (const [lid, c] of Object.entries(d.code || {})) if (LESSONS.some((l) => l.id === lid)) LS.setItem(`p:${id}:code-${lid}`, String(c));
  return id;
}
function deleteProfile(id) {
  lsKeys().filter((k) => k.startsWith(`p:${id}:`)).forEach((k) => LS.removeItem(k));
  profiles = profiles.filter((p) => p.id !== id); saveProfiles();
  if (activeId === id) {
    if (profiles.length) switchProfile(profiles[0].id);
    else { activeId = null; LS.removeItem("activeProfile"); progress = {}; }
  }
}
function pickFile(onText) {
  const inp = $("#file");
  inp.onchange = () => { const f = inp.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => onText(String(r.result)); r.readAsText(f); };
  inp.click();
}
function doImport(text) {
  try { const id = importData(text); switchProfile(id); alert(t("importOk")); location.hash = "#/"; render(); }
  catch (e) { alert(t("importErr")); }
}

function welcome() {
  $("#app").innerHTML = `<h1>${t("welcomeTitle")}</h1><p>${t("welcomeText")}</p>
    <div class="card"><label>${t("yourName")}<br><input id="newname" maxlength="30" autocomplete="off"></label>
    <div class="row" style="margin-top:10px"><button class="primary" id="go">${t("create")}</button></div></div>
    <div class="card"><p class="muted">${t("haveBackup")}</p>
    <textarea id="blob" class="editor" style="min-height:70px" placeholder="${t("pasteHere")}"></textarea>
    <div class="row" style="margin-top:8px"><button id="imp">${t("import")}</button></div><input type="file" id="file" accept=".json,application/json" hidden></div>`;
  $("#go").onclick = () => {
    const v = $("#newname").value; if (!v.trim()) return $("#newname").focus();
    switchProfile(createProfile(v)); location.hash = "#/"; render();
  };
  $("#imp").onclick = () => { const txt = $("#blob").value.trim(); txt ? doImport(txt) : pickFile(doImport); };
}

function profilePage() {
  const rows = profiles.map((p) => `<div class="card prow ${p.id === activeId ? "active" : ""}">
    <div><b>${esc(p.name)}</b> ${p.id === activeId ? `<span class="tag">${t("active")}</span>` : ""}<br>
    <span class="muted">${doneCount(p.id)}/${LESSONS.length} ${t("lessons")}</span></div>
    <div class="row">${p.id === activeId ? "" : `<button data-act="use" data-id="${p.id}">${t("use")}</button>`}
    <button data-act="rename" data-id="${p.id}">${t("rename")}</button><button data-act="del" data-id="${p.id}">${t("delete")}</button></div></div>`).join("");
  $("#app").innerHTML = `<a href="#/">${t("back")}</a><h1>${t("profiles")}</h1><p class="muted">${t("savedHere")}</p>
    <div id="pf">${rows}
    <h2>${t("newProfile")}</h2><div class="card"><input id="newname" maxlength="30" placeholder="${t("yourName")}" autocomplete="off">
    <div class="row" style="margin-top:10px"><button class="primary" data-act="new">${t("create")}</button></div></div>
    <h2>${t("backup")}</h2><div class="card"><p class="muted">${t("backupHelp")}</p>
    <textarea id="blob" class="editor" style="min-height:90px" placeholder="${t("pasteHere")}"></textarea>
    <div class="row" style="margin-top:10px"><button data-act="export">${t("export")}</button><button data-act="import">${t("import")}</button>
    <button data-act="reset">${t("resetProgress")}</button></div><input type="file" id="file" accept=".json,application/json" hidden></div></div>`;
  $("#pf").onclick = (e) => {
    const b = e.target.closest("button[data-act]"); if (!b) return;
    const act = b.dataset.act, id = b.dataset.id, p = profiles.find((x) => x.id === id);
    if (act === "use") { switchProfile(id); render(); }
    else if (act === "rename") { const n = prompt(t("renamePrompt"), p.name); if (n && n.trim()) { p.name = n.trim().slice(0, 30); saveProfiles(); render(); } }
    else if (act === "del") { if (confirm(t("confirmDelete").replace("{n}", p.name))) { deleteProfile(id); render(); } }
    else if (act === "new") {
      const v = $("#newname").value; if (!v.trim()) return $("#newname").focus();
      switchProfile(createProfile(v)); location.hash = "#/"; render();
    }
    else if (act === "export") {
      const data = JSON.stringify(exportData(), null, 2);
      $("#blob").value = data; // visible copy, useful where downloads are restricted (e.g. iPhone home-screen apps)
      try { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([data], { type: "application/json" })); a.download = `ai-by-didi-${meName()}.json`; a.click(); } catch (_) {}
    }
    else if (act === "import") { const txt = $("#blob").value.trim(); txt ? doImport(txt) : pickFile(doImport); }
    else if (act === "reset") { if (confirm(t("confirmReset").replace("{n}", meName()))) { progress = {}; save(); render(); } }
  };
}

// ---------- Router & language ----------
function render() {
  document.documentElement.lang = lang;
  document.title = t("courseTitle");
  $("#lang").value = lang;
  $("#brand").textContent = "AI by Didi";
  const me = profiles.find((p) => p.id === activeId);
  const np = $("#nav-profile"); np.textContent = "👤 " + (me ? me.name : t("profiles"));
  $("#nav-glossary").textContent = t("glossary");
  $("#nav-glossary").style.display = me ? "" : "none";
  np.style.display = me ? "" : "none";
  if (!me) { welcome(); scrollTo(0, 0); return; }
  const [, route, arg] = location.hash.split("/");
  if (route === "lesson") lesson(arg);
  else if (route === "glossary") glossary();
  else if (route === "profile") profilePage();
  else home();
  scrollTo(0, 0);
}
$("#lang").onchange = (e) => { lang = e.target.value; LS.setItem(activeId ? K("lang") : "lang", lang); render(); };
addEventListener("hashchange", render);
render();

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
