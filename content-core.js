const R = String.raw;
// Trilingual fields are arrays [es, fr, en].
const BLOCKS = [
  { id: "F", title: ["Empieza aquí · Fundamentos de IA", "Commencez ici · Fondamentaux de l'IA", "Start here · AI fundamentals"] },
  { id: 0, title: ["Bloque 0 · Matemáticas esenciales", "Bloc 0 · Maths essentielles", "Block 0 · Essential math"] },
  { id: 1, title: ["Bloque 1 · Python para Machine Learning", "Bloc 1 · Python pour le Machine Learning", "Block 1 · Python for Machine Learning"] },
  { id: 2, title: ["Bloque 2 · Machine Learning y Deep Learning", "Bloc 2 · Machine Learning et Deep Learning", "Block 2 · Machine Learning and Deep Learning"] },
  { id: 3, title: ["Bloque 3 · Generative AI y LLM Engineering", "Bloc 3 · Generative AI et LLM Engineering", "Block 3 · Generative AI and LLM Engineering"] },
  { id: 4, title: ["Bloque 4 · AI Agents y sistemas", "Bloc 4 · AI Agents et systèmes", "Block 4 · AI Agents and systems"] },
  { id: 5, title: ["Bloque 5 · AI Evaluation y Testing", "Bloc 5 · AI Evaluation et Testing", "Block 5 · AI Evaluation and Testing"] },
];
const LESSONS = [];

// ---- Helpers for the deep rewrite (content-d*.js load after all base content) ----
const Q = (q, o, a, e) => ({ q: [q, "", ""], o: o.map((x) => [x, "", ""]), a, e: [e, "", ""] });
function deepen(id, body, quiz) {
  const l = LESSONS.find((x) => x.id === id);
  if (!l) throw new Error("deepen: no lesson " + id);
  l.body = [body, "", ""];
  if (quiz) l.quiz = quiz;
}
function addBefore(id, lesson) {
  const i = LESSONS.findIndex((x) => x.id === id);
  if (i < 0) throw new Error("addBefore: no lesson " + id);
  lesson.body = [lesson.body, "", ""];
  lesson.title = [lesson.title, "", ""];
  LESSONS.splice(i, 0, lesson);
}
function addAfter(id, lesson) {
  const i = LESSONS.findIndex((x) => x.id === id);
  if (i < 0) throw new Error("addAfter: no lesson " + id);
  lesson.body = [lesson.body, "", ""];
  lesson.title = [lesson.title, "", ""];
  LESSONS.splice(i + 1, 0, lesson);
}

// Translations live in tr-*.js files: tr("fr", "F-1", {title, body, quiz:[{q, o:[...], e}]})
const TR = { fr: {}, en: {} };
function tr(lg, id, o) { TR[lg][id] = o; }
