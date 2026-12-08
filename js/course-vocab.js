

/* ===== 12. COURSE VOCAB (words come from data2.js) ===== */
(() => {
  const SEC = "Course Vocab", topics = [];
  const taken = new Set(DEFAULT_KO.map(w => w.id));
  COURSE_WORDS.forEach(w => {
    let n = topics.indexOf(w.category) + 1;
    if (!n) n = topics.push(w.category);
    DEFAULT_KO.push({ ...w, id: taken.has(w.id) ? "cv-" + w.id : w.id, section: SEC, cls: n });
  });
  if (typeof CLASS_NAMES !== "undefined") {
    CLASS_NAMES.ko = CLASS_NAMES.ko || {};
    CLASS_NAMES.ko[SEC] = Object.fromEntries(topics.map((t, i) => [i + 1, t]));
  }
})();
setLang(lang); // reload so the new words appear
