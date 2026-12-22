/* VocabVibe: app.js = all the logic. Sections are numbered below. */
/* ===== 1. SETTINGS AND SMALL HELPER FUNCTIONS ===== */
const KEY = "vocabvibe_words", PKEY = "vocabvibe_progress", SKEY = "vocabvibe_status";
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const dayKey = d => { d = d || new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }; // 2026-11-23
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };

/* ===== 2. LANGUAGE AND SAVING (each language has its own words and progress) ===== */
const DEFAULTS = { en: DEFAULT_WORDS, ko: DEFAULT_KO };
let lang = load("vocabvibe_lang", "en"); if (!DEFAULTS[lang]) lang = "en";
let words, prog, vmarks = {}; // vmarks: "I know it" marks of verb cards, saved with the word marks (keys start with vm:)
const sfx = () => lang === "en" ? "" : "_" + lang; // English keeps the old keys, so saved words stay
function loadLang() { // words come from data.js; only marks and progress come from the browser
  words = structuredClone(DEFAULTS[lang]);
  const st = load(SKEY + sfx(), null) || Object.fromEntries((load(KEY + sfx(), []) || []).map(o => [o.id, o.status])); // first run: reuse old marks
  words.forEach(w => w.status = st[w.id] || "new");
  vmarks = Object.fromEntries(Object.entries(st).filter(([k]) => k.startsWith("vm:")));
  prog = load(PKEY + sfx(), { best: 0, streak: 0, last: "" });
}
function save() { // saves only marks and progress, never the words
  localStorage.setItem(SKEY + sfx(), JSON.stringify({ ...Object.fromEntries(words.filter(w => w.status !== "new").map(w => [w.id, w.status])), ...vmarks }));
  localStorage.setItem(PKEY + sfx(), JSON.stringify(prog)); stats();
  window.dispatchEvent(new Event("oratorix:changed")); // auth.js saves your progress to your account when you are signed in
}
function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(t.h); t.h = setTimeout(() => t.classList.remove("show"), 2200); }

function logMistake(id, ok) { // remembers wrong answers; a later correct answer removes the word again
  prog.mistakes = prog.mistakes || [];
  const has = prog.mistakes.includes(id);
  if (!ok && !has) prog.mistakes.push(id);
  else if (ok && has) prog.mistakes = prog.mistakes.filter(x => x !== id);
  else return;
  save();
} 

/* ----- SPACED REVIEW: a known word comes back after 1, 3, 7, 14, then 30 days ----- */
const SRS_DAYS = [1, 3, 7, 14, 30];
const srsDate = n => dayKey(new Date(Date.now() + 864e5 * n));
function srsAdd(id) { prog.srs = prog.srs || {}; if (!prog.srs[id]) prog.srs[id] = { s: 0, due: srsDate(SRS_DAYS[0]) }; } // caller saves
function srsResult(id, ok) { // a correct answer moves it on only when it is due; a wrong answer starts it again
  const r = prog.srs && prog.srs[id]; if (!r || (ok && r.due > dayKey())) return;
  r.s = ok ? Math.min(r.s + 1, SRS_DAYS.length - 1) : 0; r.due = srsDate(SRS_DAYS[r.s]); save();
}
const srsDue = () => Object.keys(prog.srs || {}).filter(id => prog.srs[id].due <= dayKey() && words.some(w => w.id === id));

/* ===== 3. STREAK AND PROGRESS NUMBERS ===== */
function touch() { // daily streak, and the list of days you studied (for the home calendar)
  const now = new Date(), key = dayKey(now), today = now.toDateString(); prog.days = prog.days || []; let changed = false;
  if (!prog.days.includes(key)) { prog.days = [...prog.days.slice(-120), key]; changed = true; }
  if (prog.last === today) { if (changed) save(); return; }
  prog.streak = prog.last === new Date(Date.now() - 864e5).toDateString() ? prog.streak + 1 : 1; prog.last = today; save();
}
function stats() {
  $("#s-total").textContent = words.length;
  $("#s-known").textContent = words.filter(w => w.status === "known").length;
  $("#s-best").textContent = prog.best + "%";
  $("#s-streak").textContent = prog.streak;
}
function say(t) { stopLoop(); if ("speechSynthesis" in window) { const u = new SpeechSynthesisUtterance(t); u.lang = lang === "ko" ? "ko-KR" : "en-US"; u.rate = .9; speechSynthesis.cancel(); speechSynthesis.speak(u); } else toast("Speech is not supported in this browser."); }

/* ----- LOOP LISTENING: says "word = meaning" 10 times (word in its own language, meaning in English) ----- */
const LOOPS = 10;
let loopRun = 0, loopBtn = null;
const VERB_LOOPS = 5;
const loopVerb = (v, btn) => loopWord(null, btn, { term: v.base, def: v.meaning, n: VERB_LOOPS }); // verb loop: verb, then its meaning, 5 times
const wait = ms => new Promise(r => setTimeout(r, ms));
function stopLoop() { // stops the loop and puts the button text back
  loopRun++;
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  if (loopBtn) { loopBtn.textContent = loopBtn.dataset.t; loopBtn.classList.remove("on"); loopBtn = null; }
}
function speakPart(text, l) { // speaks one piece and waits until it has finished
  return new Promise(res => { const u = new SpeechSynthesisUtterance(text); u.lang = l; u.rate = 1.35; u.onend = u.onerror = () => res(); speechSynthesis.speak(u); });
}
async function loopWord(w, btn, opt) { // opt = { term, def, n } lets verbs use their own text and repeat count
  const term = opt ? opt.term : w.term, def = opt ? opt.def : w.def, N = opt ? opt.n : LOOPS;
  if (!("speechSynthesis" in window)) { toast("Speech is not supported in this browser."); return; }
  const same = btn && loopBtn === btn; stopLoop(); if (same) { toast("Loop stopped"); return; } // click again = stop
  const run = loopRun, termLang = lang === "ko" ? "ko-KR" : "en-US";
  if (btn) { btn.dataset.t = btn.dataset.t || btn.textContent; btn.textContent = "Stop loop"; btn.classList.add("on"); loopBtn = btn; }
  await wait(40);
  for (let i = 1; i <= N && run === loopRun; i++) {
    toast(`Loop ${i} of ${N}`);
    await speakPart(term, termLang); if (run !== loopRun) return;
    await wait(40);
    await speakPart(def, "en-US"); if (run !== loopRun) return;
    await wait(100);
  }
  if (run === loopRun) { stopLoop(); toast("Loop finished"); }
}

/* ===== 4. NAVIGATION (switch between Home, Learn, Flashcards, Quiz) ===== */
function show(v, keep) { // keep = true: stay inside a class page (used by "New quiz" style buttons)
  stopLoop(); if (!keep) leaveAllCM();
  if (v === "home") renderHome();
  ["home", "learn", "verbs", "flash", "quiz", "game", "speak", "class", "path", "profile"].forEach(n => $("#v-" + n).hidden = n !== v);
  if (v === "profile" && window.renderProfile) window.renderProfile();
  const hl = v === "class" ? CP.from : v === "path" ? PATH.back : v === "profile" ? "" : v; // on a class page the tab you came from stays lit
  document.querySelectorAll("[data-view]").forEach(b => b.classList.toggle("on", b.dataset.view === hl));
  ddBtn.classList.toggle("on", PRACTISE.includes(hl)); setDD(false); setDDLabels(hl);
  scrollTo(0, 0);
  if (v === "flash") buildDeck();
  if (v === "verbs") showVT(VT);
  if (v === "learn") renderLearn(); // progress on the topic tiles stays up to date
  if (v === "speak") { $("#sp-setup").hidden = false; $("#sp-play").hidden = true; $("#sp-end").hidden = true; }
  if (v === "game") { $("#gm-setup").hidden = false; $("#gm-play").hidden = true; $("#gm-end").hidden = true; }
  if (v === "quiz") { $("#qz-setup").hidden = false; $("#qz-play").hidden = true; $("#qz-end").hidden = true; syncReview(); }
  if (v === "flash" || v === "quiz" || v === "game" || v === "speak") CMP[v]().render(); // the topic tiles show your newest progress
  renderNext();
}
document.querySelectorAll("[data-view]").forEach(b => b.onclick = () => show(b.dataset.view));

/* ===== 4b. HEADER MENUS (hamburger, Practise dropdown, search icon) ===== */
const PRACTISE = ["flash", "quiz", "game", "speak"];
const burger = $("#burger"), drawer = $("#drawer"), dbg = $("#drawer-bg"), ddBtn = $("#dd-btn"), ddMenu = $("#dd-menu"), sbtn = $("#sbtn"), sbox = $("#sbox");
function setDD(open) { ddMenu.hidden = !open; ddBtn.setAttribute("aria-expanded", open); }
function setDDLabels(hl) { // header buttons show the page you are on: Words / Verbs, Flashcards / Quiz / Game / Speak
  const set = (btn, text) => { const el = btn.querySelector(".lbl"); if (el) el.textContent = text; else btn.firstChild.textContent = text + " "; };
  set($("#learn-dd-btn"), { learn: "Words", verbs: "Verbs" }[hl] || "Learn");
  set(ddBtn, { flash: "Flashcards", quiz: "Quiz", game: "Game", speak: "Speak" }[hl] || "Practise");
}
function setSearch(open) { sbox.hidden = !open; sbtn.setAttribute("aria-expanded", open); if (open) gs.focus(); else gr.hidden = true; }
function setDrawer(open) { if (open === !drawer.hidden) return; drawer.hidden = dbg.hidden = !open; burger.setAttribute("aria-expanded", open); (open ? drawer.querySelector("button") : burger).focus(); }
burger.onclick = () => setDrawer(drawer.hidden);
dbg.onclick = () => setDrawer(false);
drawer.addEventListener("click", e => { if (e.target.closest("button")) setDrawer(false); }); // picking anything closes the menu
ddBtn.onclick = () => { setDD(ddMenu.hidden); setSearch(false); };
sbtn.onclick = () => { setSearch(sbox.hidden); setDD(false); };
document.addEventListener("click", e => { if (!e.target.closest(".dd")) setDD(false); if (!e.target.closest(".hsearch")) setSearch(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") { setDD(false); setSearch(false); setDrawer(false); } });

/* ===== 5. LEARN TAB (search, filters, word cards) ===== */
function cats() { return [...new Set(words.map(w => w.category).filter(Boolean))].sort(); }
/* ----- PICKER: choose a section (Mixed vocabulary, Noun, Pronoun...) then a class. Used by Learn, Flashcards and Quiz ----- */
const cl = w => w.cls || 1; // a word with no class is in Class 1
const SECTIONS = ["Course Vocab", "Mixed vocabulary", "Noun", "Pronoun", "Adjective", "Adverb", "Preposition", "Conjunction", "Interjection", "Phrase", "Number"]; // "Number" shows in Korean only
const sec = w => w.section || "Mixed vocabulary"; // a word with no section is in Mixed vocabulary
const wordClassName = (s, n) => (typeof CLASS_NAMES !== "undefined" && CLASS_NAMES[lang]?.[s]?.[n]) || ""; // topic name of a class (from CLASS_NAMES in data.js)
/* ----- LIST PICKER helpers: a vertical list of sections; the chosen one opens its classes underneath ----- */
const CHEV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
const clsLabel = (n, nm) => `Class ${n}.${nm ? " " + esc(String(nm).replace(/&/g, "and")) : ""}`; // "Class 1. People, animals and things"
function pickerHTML(groups, openKey, nums, curCls, nameOf, none, dataKey) { // groups = section (or level) names
  return groups.map(g => { const open = g === openKey;
    return `<div class="pgroup${open ? " open" : ""}"><button class="psec" data-${dataKey}="${g}" aria-expanded="${open}"><span>${g}</span>${CHEV}</button>` +
      (open ? `<ul class="psub">${nums.length ? nums.map(n => `<li><button class="pcls${n === +curCls ? " on" : ""}" data-cls="${n}">${clsLabel(n, nameOf(n))}</button></li>`).join("") : `<li class="muted">${none}</li>`}</ul>` : "") + `</div>`; }).join("");
}
function keepFocus(box, sel) { const el = $(box).querySelector(sel); if (el) el.focus(); }
function scrollToContent(el) { // after a class is picked, bring the words or the Start button into view
  if (!el) return; el.style.scrollMarginTop = "90px";
  el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
}
function makePicker(secBox, clsBox, onChange, pageMode) { // pageMode: choosing a class opens its own page
  const P = {
    sec: "", cls: "",
    ready() { return !!(P.sec && P.cls); },
    render() {
      const nums = [...new Set(words.filter(w => sec(w) === P.sec).map(cl))].sort((a, b) => a - b);
      if (!nums.includes(+P.cls)) P.cls = "";
      $(secBox).innerHTML = pickerHTML(SECTIONS.filter(n => n !== "Number" || lang === "ko"), P.sec, nums, P.cls, n => wordClassName(P.sec, n), `No words in “${esc(P.sec)}” yet. Add some in data.js.`, "sec");
      $(clsBox).innerHTML = ""; $(clsBox).hidden = true; // classes now open inside the section list
    }
  };
  $(secBox).onclick = e => {
    const c = e.target.closest("[data-cls]");
    if (c) { P.cls = pageMode || +P.cls !== +c.dataset.cls ? c.dataset.cls : ""; P.render(); keepFocus(secBox, `[data-cls="${c.dataset.cls}"]`); onChange(); if (P.cls && !pageMode) scrollToContent($(clsBox).nextElementSibling); return; }
    const b = e.target.closest("[data-sec]"); if (!b) return;
    P.sec = P.sec === b.dataset.sec ? "" : b.dataset.sec; P.cls = ""; P.render(); keepFocus(secBox, `[data-sec="${b.dataset.sec}"]`); onChange();
  };
  return P;
}
const PL = makePicker("#lv-chips", "#cl-chips", () => PL.ready() ? openClass("word", PL.sec, PL.cls) : renderLearn(), true); // Learn: a class opens its own page
const PF = makePicker("#fc-secs", "#fc-cls", () => PF.ready() ? enterCM("flash", PF.sec, PF.cls) : buildDeck(), true); // Flashcards: a class opens its own page
const PQ = makePicker("#qz-secs", "#qz-cls", () => { $("#qz-msg").textContent = ""; if (PQ.ready()) enterCM("quiz", PQ.sec, PQ.cls); }, true); // Quiz
const PG = makePicker("#gm-secs", "#gm-cls", () => { $("#gm-msg").textContent = ""; if (PG.ready()) enterCM("game", PG.sec, PG.cls); }, true); // Game
const PS = makePicker("#sp-secs", "#sp-cls", () => { $("#sp-msg").textContent = ""; if (PS.ready()) enterCM("speak", PS.sec, PS.cls); }, true); // Speak
function renderPickers() { PL.render(); PF.render(); PQ.render(); PG.render(); PS.render(); } // called when the language changes
/* ----- WORD IMAGES: folder path is images/<language>/<level>/class <number>/<id>.png
   Example: images/korean/beginner/class 1/k9.png. Also tries .jpg, .jpeg, .webp; no picture if none is found ----- */

function picBase(w) {
  if (w.base) return `images/${lang === "ko" ? "korean" : "english"}/verbs/${String(w.level || "Beginner").toLowerCase()}/class ${w.cls || 1}/${w.id}`; // verbs
  return `images/${lang === "ko" ? "korean" : "english"}/${(sec(w) !== "Mixed vocabulary" ? sec(w) : w.level || "Beginner").toLowerCase()}/class ${cl(w)}/${w.id}`;
}
function picErr(img) {
  const types = ["png", "jpg", "jpeg", "webp"], i = +img.dataset.i + 1;
  if (i < types.length) { img.dataset.i = i; img.src = encodeURI(`${img.dataset.n}.${types[i]}`); } else img.remove();
}

/* ----- SHOW A WORD PICTURE IN AN <img> (used by Flashcards back and Quiz feedback) ----- */
function setPic(el, w) {
  const types = ["png", "jpg", "jpeg", "webp"]; let i = 0;
  el.hidden = true; el.alt = w.term;
  el.onload = () => { el.hidden = false; };
  el.onerror = () => { if (++i < types.length) el.src = encodeURI(`${picBase(w)}.${types[i]}`); else el.hidden = true; };
  el.src = encodeURI(`${picBase(w)}.${types[0]}`);
}

const moreHTML = w => (w.col ? `<p class="more"><b>Collocations:</b> ${esc(w.col)}</p>` : "") + (w.syn ? `<p class="more"><b>Synonyms:</b> ${esc(w.syn)}</p>` : ""); // collocations and synonyms (English adjectives)
const wordCardHTML = w => `
    <article class="word">
      <img class="pic" src="${esc(encodeURI(picBase(w)))}.png" data-n="${esc(picBase(w))}" data-i="0" onerror="picErr(this)" alt="${esc(w.term)}" loading="lazy">
      <div class="tags"><span class="tag">${esc(w.pos)}</span><span class="tag">${esc(sec(w))}</span><span class="tag">Class ${cl(w)}</span>${w.category ? `<span class="tag">${esc(w.category)}</span>` : ""}
        ${w.status !== "new" ? `<span class="tag ${w.status}">${w.status === "known" ? "Known" : "Need practice"}</span>` : ""}</div>
      <h3>${esc(w.term)} <small class="muted">${esc([w.roman, w.pron].filter(Boolean).join(" · "))}</small></h3>
      <p>${esc(w.def)}</p><p class="ex">${esc(w.ex)}${w.extr ? "<br>" + esc(w.extr) : ""}</p>${moreHTML(w)}
      <div class="acts" data-id="${w.id}"><button data-a="say">Listen</button><button data-a="ex">Listen sentence</button><button data-a="loop">Loop ×10</button></div>
    </article>`;
function renderLearn() { // the Learn tab is now only the picker; each class opens its own page (see CLASS PAGE below)
  renderSecTiles(); $("#grid").innerHTML = "";
}
$("#grid").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  const id = b.parentElement.dataset.id, w = words.find(x => x.id === id);
  if (b.dataset.a === "say") say(w.term);
  if (b.dataset.a === "ex") say(w.ex);
  if (b.dataset.a === "loop") loopWord(w, b);
};

/* ===== 5b. CLASS PAGE (a separate page for one class: its vocabulary). Back button and browser Back both return to the list ===== */
const CP = { kind: "", group: "", cls: 1, from: "learn" };
function classList() { // the words or verbs of the open class
  if (CP.kind === "verb") return allVerbs().filter(v => v.level === CP.group && (v.cls || 1) === +CP.cls);
  return words.filter(w => sec(w) === CP.group && cl(w) === +CP.cls).sort((a, b) => CP.group === "Number" ? 0 : a.term.localeCompare(b.term));
}
function renderClassPage() {
  const verb = CP.kind === "verb", n = +CP.cls, list = classList();
  const nm = verb ? ((typeof VERB_CLASS_NAMES !== "undefined" && VERB_CLASS_NAMES[lang]?.[CP.group]?.[n]) || "") : wordClassName(CP.group, n);
  $("#cp-crumb").textContent = (verb ? "Verbs · " : "") + CP.group;
  $("#cp-title").innerHTML = clsLabel(n, nm);
  $("#cp-count").textContent = list.length + (verb ? (list.length === 1 ? " verb" : " verbs") : (list.length === 1 ? " word" : " words"));
  $("#cp-note").hidden = !verb; $("#cp-tabs").hidden = verb; // Words | Flashcards tabs are for word classes
  $("#cp-grid").innerHTML = list.length ? list.map(verb ? verbCardHTML : wordCardHTML).join("") : `<p class="empty">No ${verb ? "verbs" : "words"} in this class yet.</p>`;
}
function openClass(kind, group, cls, viaPath) {
  Object.assign(CP, { kind, group, cls: +cls, from: kind === "verb" ? "verbs" : "learn" });
  $("#cp-back").textContent = viaPath ? "← Back to path" : "← Back to list";
  try { history.pushState({ cls: 1, kind, group, n: +cls }, ""); } catch (e) {} // lets the browser Back button close the page
  renderClassPage(); show("class"); $("#cp-back").focus({ preventScroll: true });
}
$("#cp-back").onclick = () => { if (history.state && history.state.cls) history.back(); else show(CP.from); };
window.addEventListener("popstate", e => {
  const s = e.state;
  if (s && s.cls) { Object.assign(CP, { kind: s.kind, group: s.group, cls: s.n, from: s.kind === "verb" ? "verbs" : "learn" }); renderClassPage(); show("class"); }
  else if (s && s.path) { Object.assign(PATH, { kind: s.kind, group: s.group, back: s.back, act: s.act || "" }); renderPath(); show("path"); }
  else if (s && s.profile) show("profile");
  else if (s && s.cm) applyCM(s.cm, s.group, s.n);
  else if (CM) show(CM);
  else if (!$("#v-profile").hidden) show(PROF_FROM);
  else if (!$("#v-class").hidden) show(CP.from);
  else if (!$("#v-path").hidden) show(PATH.back);
});
$("#cp-grid").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.loop) { const v = allVerbs().find(x => x.id === b.dataset.loop); if (v) loopVerb(v, b); return; } // verb cards: Loop button
  if (b.dataset.speak !== undefined) { say(b.dataset.speak); return; } // verb cards
  const w = words.find(x => x.id === b.parentElement.dataset.id); if (!w) return;
  if (b.dataset.a === "say") say(w.term);
  if (b.dataset.a === "ex") say(w.ex);
  if (b.dataset.a === "loop") loopWord(w, b);
};

/* ===== 5b2. PROFILE PAGE (content is drawn by auth.js). Back button and browser Back both return to where you were ===== */
let PROF_FROM = "home";
function openProfile() {
  PROF_FROM = ["home", "learn", "verbs", "flash", "quiz", "game", "speak", "class"].find(n => !$("#v-" + n).hidden) || "home";
  try { history.pushState({ profile: 1 }, ""); } catch (e) {}
  show("profile"); scrollTo(0, 0);
}
$("#pf-back").onclick = () => { if (history.state && history.state.profile) history.back(); else show(PROF_FROM); };




/* ===== 5c. CLASS PAGES FOR FLASHCARDS, QUIZ, GAME, SPEAK AND VERBS ===== */
/* Picking a class hides the list and shows that class on its own page (Back button and browser Back return to the list). */
let CM = ""; // which view is currently showing a class page ("" = none)
const CMP = { flash: () => PF, quiz: () => PQ, game: () => PG, speak: () => PS };
function leaveAllCM() {
  document.querySelectorAll("section.cm").forEach(el => { el.classList.remove("cm"); el.querySelector(".cbar").hidden = true; });
  CM = "";
}
function applyCM(v, group, cls) {
  const n = +cls, verbs = v === "verbs";
  if (verbs) { VLV = group; VCL = n; } else { const P = CMP[v](); P.sec = group; P.cls = n; P.render(); }
  show(v); // resets the view and leaves any older class page
  const el = $("#v-" + v), nm = verbs ? ((typeof VERB_CLASS_NAMES !== "undefined" && VERB_CLASS_NAMES[lang]?.[group]?.[n]) || "") : wordClassName(group, n);
  el.classList.add("cm"); CM = v;
  el.querySelector(".cb-crumb").textContent = (verbs ? "Verbs · " : "") + group;
  el.querySelector(".cb-title").innerHTML = clsLabel(n, nm);
  el.querySelector(".cbar").hidden = false;
  if (verbs) showVT(VT);
  scrollTo(0, 0); el.querySelector(".cb-back").focus({ preventScroll: true });
  renderNext();
}
function enterCM(v, group, cls) {
  try { history.pushState({ cm: v, group, n: +cls }, ""); } catch (e) {}
  applyCM(v, group, cls);
}
document.querySelectorAll(".cb-back").forEach(b => b.onclick = () => { if (history.state && history.state.cm) history.back(); else if (CM) show(CM); });

/* ===== 6. FLASHCARDS (flip, Known, Need practice) ===== */
let deck = [], di = 0;
function buildDeck() {
  const f = $("#fc-filter").value;
  $("#fc-empty").textContent = PF.ready() ? "No cards match this filter. Try “All cards”." : "Pick a section and a class to see cards.";
  deck = !PF.ready() ? [] : words.filter(w => sec(w) === PF.sec && cl(w) === +PF.cls &&
    (f === "all" || (f === "practice" ? w.status === "practice" : w.status !== "known")));
  di = 0; drawCard();
}
function drawCard() {
  const has = deck.length > 0;
  $("#fc-empty").hidden = has; $("#fc-area").hidden = !has;
  if (!has) { $("#fc-count").textContent = ""; return; }
  stopLoop();
  const w = deck[di], card = $("#card"), wasFlipped = card.classList.contains("flipped");
  card.classList.remove("flipped");
  $("#fc-count").textContent = `Card ${di + 1} of ${deck.length}`;
  $("#fc-meta").textContent = `${sec(w)} · Class ${cl(w)}${w.category ? " · " + w.category : ""}`;
  $("#fc-term").textContent = w.term; $("#fc-pron").textContent = [w.roman, w.pron].filter(Boolean).join(" · ");
  // the back of the card is filled in after it has turned away, so the next answer is never seen early
  clearTimeout(drawCard.t);
  const fillBack = () => {
    $("#fc-pos").textContent = w.pos; $("#fc-def").textContent = w.def; $("#fc-ex").textContent = `"${w.ex}"` + (w.extr ? ` (${w.extr})` : "");
    $("#fc-more").innerHTML = [w.col ? "<b>Collocations:</b> " + esc(w.col) : "", w.syn ? "<b>Synonyms:</b> " + esc(w.syn) : ""].filter(Boolean).join("<br>");
    setPic($("#fc-pic"), w);
  };
  if (wasFlipped) drawCard.t = setTimeout(fillBack, 300); else fillBack();
}
const step = d => { di = (di + d + deck.length) % deck.length; drawCard(); };
function rate(s) {
  const w = deck[di], g = sec(w), n = cl(w), before = classStatus("word", g, n);
    w.status = s; if (s === "known") srsAdd(w.id); save(); touch(); renderLearn(); renderNext();;
  toast(classMsg("word", g, n, before, s));
  if (di === deck.length - 1) toast("You reached the end of the deck"); step(1);
}
$("#card").onclick = () => $("#card").classList.toggle("flipped");
$("#fc-next").onclick = () => step(1); $("#fc-prev").onclick = () => step(-1);
$("#fc-say").onclick = () => say(deck[di].term);
$("#fc-say-ex").onclick = () => say(deck[di].ex);
$("#fc-loop").onclick = e => loopWord(deck[di], e.currentTarget);
$("#fc-known").onclick = () => rate("known"); $("#fc-practice").onclick = () => rate("practice");
$("#fc-filter").onchange = buildDeck;
document.addEventListener("keydown", e => {
  if ($("#v-flash").hidden || !deck.length || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1);
});






// English voice feedback messages and assistant helper
const englishMotivators = [
  "Fantastic job! Keep up the great work!",
  "Brilliant! You are crushing it today!",
  "Spot on! Your hard work is really paying off.",
  "Amazing correct answer! Keep moving forward!",
  "Fantastic job! Keep up the great work!",
  "Brilliant! You are crushing it today!",
  "Superb execution! You are totally nailing this workflow!",
  "Incredible focus! Your dedication is really shining through!",
  "Outstanding effort! You are making massive progress today!",
  "Phenomenal work! Everything is coming together seamlessly!",
  "Exceptional touch! You always get the exact right details!",
  "Terrific speed! You are flying through these tasks!",
  "Stellar performance! Your hard work is truly paying off!",
  "A+ mindset! You handle every challenge like an absolute pro!",
  "Marvelous output! Keep this amazing momentum going!",
  ];

const englishCorrect = [
  "Correct! You nailed that one.",
  "Right on target! Excellent choice.",
  "That's correct! Well done.",
  "Spot on! That is the exact right answer.",
  "Bingo! You got it on the first try.",
  "Right on target! You really know your stuff.",
  "Awesome! You answered that without a hitch.",
  "Nailed it! That is completely accurate.",
  "Way to go! You got that one right.",
  "Spot-on! Your hard work is clearly paying off.",
  "Yes! You hit the nail right on the head.",
  "Great job! That is the correct answer.",
  "Boom! You mastered that one effortlessly.",
];

const englishWrong = [
  "Not quite right, but don't give up!",
  "Oops, that wasn't it. Keep trying your best!",
  "Incorrect, but mistakes help you learn faster!",
  "Not quite right, but don't give up!",
  "Almost there! Review it and try once more.",
  "Good try, but that is not quite accurate.",
  "Not quite what we are looking for, give it another shot!",
  "Close, but not quite right yet. Keep thinking!",
  "That is incorrect, but you will get it next time.",
  "Not quite! Take a second look and try again.",
  "Good effort, but that missed the mark slightly.",
  "Not quite right! Don't get discouraged, try again.",
  "That's a miss, but keep going you can figure it out!"
];

function speakFeedback(isCorrect) {
  const pool = isCorrect ? [...englishMotivators, ...englishCorrect] : englishWrong;
  const msg = pool[Math.random() * pool.length | 0];
  
  // Force English voice pronunciation
  if ("speechSynthesis" in window) {
    const u = new SpeechSynthesisUtterance(msg);
    u.lang = "en-US";
    u.rate = 1.0;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  } else {
    say(msg);
  }

}



/* ===== 7. QUIZ (questions, feedback, score, retry) ===== */
let Q = {};
let QMODE = "meaning"; // quiz type: meaning, rev (English → Korean) or listen
document.querySelectorAll("[data-qm]").forEach(b => b.onclick = () => { QMODE = b.dataset.qm; document.querySelectorAll("[data-qm]").forEach(x => x.classList.toggle("on", x === b)); });
function startQuiz(ids) {
  const msg = $("#qz-msg"); msg.textContent = "";
  if (!ids && !PQ.ready()) { msg.textContent = "Pick a section and a class first."; return; }
  if (words.length < 4) { msg.textContent = "Add at least 4 words to play."; return; }
  const pool = ids ? words.filter(w => ids.includes(w.id)) : words.filter(w => sec(w) === PQ.sec && cl(w) === +PQ.cls);
  if (!pool.length) { msg.textContent = "No words in this class yet."; return; }
    Q = { qs: shuffle(pool).slice(0, 10), i: 0, score: 0, wrong: [], done: false, mode: QMODE };
  $("#qz-setup").hidden = true; $("#qz-end").hidden = true; $("#qz-play").hidden = false; ask();

}
function ask() {
  const w = Q.qs[Q.i]; Q.done = false;
  
  // Get other words to use as wrong options
  const otherWords = words.filter(x => x.id !== w.id && x.def);
  const shuffledOthers = shuffle(otherWords);
  
  // Build an array of exactly 4 choices (1 correct + 3 wrong)
  const choices = [w.def, shuffledOthers[0]?.def, shuffledOthers[1]?.def, shuffledOthers[2]?.def].filter(Boolean);
  
  // Fallback padding if vocabulary list is tiny
  while (choices.length < 4) {
    choices.push("Alternative meaning " + choices.length);
  }
  
  Q.opts = shuffle(choices.map((def, idx) => {
    // Match back to the word object or create a pseudo-option object
    if (def === w.def) return w;
    return shuffledOthers.find(x => x.def === def) || { id: "opt_" + idx, def };
  }));
  if (Q.mode === "rev") Q.opts = shuffle([w, ...shuffle(words.filter(x => x.id !== w.id && x.term)).slice(0, 3)]); // English → Korean: the options are words

  $("#qz-prog").textContent = `Question ${Q.i + 1} of ${Q.qs.length} · Score ${Q.score}`;
  $("#qz-bar").style.width = (Q.i / Q.qs.length * 100) + "%";
  $("#qz-q").innerHTML = Q.mode === "rev" ? `Which word means “${esc(w.def)}”?`
    : Q.mode === "listen" ? `Listen, then choose the meaning. <button class="btn" data-qsay="1">🔊 Listen again</button>`
    : `What does “${esc(w.term)}” mean? <small class="muted">${esc(w.pos)}</small>`;
  $("#qz-opts").innerHTML = Q.opts.map((o, k) => `<button data-k="${k}">${esc(Q.mode === "rev" ? o.term : o.def)}</button>`).join("");
  if (Q.mode === "listen") say(w.term);
  $("#qz-fb").hidden = true; $("#qz-next").hidden = true;
}

$("#qz-q").onclick = e => { if (e.target.closest("[data-qsay]")) say(Q.qs[Q.i].term); }; // Listen again (Listening quiz)
$("#qz-opts").onclick = e => {
  const b = e.target.closest("button"); if (!b || Q.done) return; Q.done = true;
  const w = Q.qs[Q.i], pick = Q.opts[b.dataset.k], ok = pick.id === w.id;
  speakFeedback(ok);
  [...$("#qz-opts").children].forEach((x, k) => { x.disabled = true; if (Q.opts[k].id === w.id) x.classList.add("right"); });
  if (ok) Q.score++; else { b.classList.add("wrong"); Q.wrong.push(w.id); }
  logMistake(w.id, ok); srsResult(w.id, ok);
  $("#qz-fb").innerHTML = (ok ? `<b>Correct!</b> ` : Q.mode === "rev" ? `<b>Not quite.</b> “${esc(pick.term)}” means “${esc(pick.def)}”. ` : `<b>Not quite.</b> That meaning belongs to “${esc(pick.term)}”. `) +
  `“${esc(w.term)}” means: ${esc(w.def)}<br><em>Example: ${esc(w.ex)}${w.extr ? " (" + esc(w.extr) + ")" : ""}</em>${moreHTML(w)}<div class="row left"><button class="btn" data-say="term">Listen</button><button class="btn" data-say="ex">Listen sentence</button></div><img id="qz-pic" class="pic-sm" alt="" hidden>`;
  setPic($("#qz-pic"), w); $("#qz-fb").hidden = false; $("#qz-next").hidden = false;
  $("#qz-next").textContent = Q.i === Q.qs.length - 1 ? "See results" : "Next question";
};
$("#qz-next").onclick = () => {
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  if (++Q.i < Q.qs.length) return ask();
  const pct = Math.round(Q.score / Q.qs.length * 100);
  prog.best = Math.max(prog.best, pct); save(); touch();
  $("#qz-play").hidden = true; $("#qz-end").hidden = false;
  $("#qz-score").textContent = `${Q.score}/${Q.qs.length} (${pct}%)`;
  $("#qz-note").textContent = Q.wrong.length ? `Words to review: ${Q.wrong.map(id => words.find(w => w.id === id)?.term).join(", ")}` : "Perfect score. Great work!";
  $("#qz-retry").hidden = !Q.wrong.length;
};
$("#qz-start").onclick = () => startQuiz();
$("#qz-fb").onclick = e => { const b = e.target.closest("[data-say]"); if (b) say(Q.qs[Q.i][b.dataset.say]); }; // Listen buttons in the feedback box
$("#vq-hint").onclick = e => { const b = e.target.closest("[data-vsay]"); if (!b) return; const { v, t } = VQ.qs[VQ.i]; say(b.dataset.vsay === "verb" ? v.base : fillS(v.ex[t])); }; // Listen buttons under the question
$("#qz-retry").onclick = () => startQuiz(Q.wrong);
const mistakeIds = () => (prog.mistakes || []).filter(id => words.some(w => w.id === id));
function syncReview() { const n = mistakeIds().length, b = $("#qz-review"); b.hidden = !n; b.textContent = `Review mistakes (${n})`; const d = srsDue().length, c = $("#qz-due"); c.hidden = !d; c.textContent = `Review due (${d})`; }
$("#qz-due").onclick = () => startQuiz(srsDue());
$("#qz-review").onclick = () => startQuiz(mistakeIds());
$("#qz-again").onclick = () => show("quiz", true);

/* ===== 8a. GUESS THE WORD GAME (English clue, pick the right word) ===== */
let G = {};
const keyOf = t => String(t || "").toLowerCase().replace(/[.\s]+$/g, "");
function gameOptions(w) { // the right word + 3 wrong words that never repeat a word or a meaning
  const pick = [w], seenT = new Set([w.term]), seenD = new Set([keyOf(w.def)]);
  const tiers = [words.filter(x => sec(x) === sec(w) && cl(x) === cl(w)), words.filter(x => sec(x) === sec(w)), words];
  for (const tier of tiers) for (const x of shuffle(tier)) {
    if (pick.length >= 4) break;
    if (seenT.has(x.term) || seenD.has(keyOf(x.def))) continue;
    pick.push(x); seenT.add(x.term); seenD.add(keyOf(x.def));
  }
  return shuffle(pick);
}
function startGame(ids) {
  const msg = $("#gm-msg"); msg.textContent = "";
  if (!ids && !PG.ready()) { msg.textContent = "Pick a section and a class first."; return; }
  const pool = ids ? words.filter(w => ids.includes(w.id)) : words.filter(w => sec(w) === PG.sec && cl(w) === +PG.cls);
  if (!pool.length) { msg.textContent = "No words in this class yet."; return; }
  G = { qs: shuffle(pool).slice(0, 10), i: 0, score: 0, wrong: [], done: false };
  $("#gm-setup").hidden = true; $("#gm-end").hidden = true; $("#gm-play").hidden = false; askGame();
}
function askGame() {
  const w = G.qs[G.i]; G.w = w; G.done = false; G.opts = gameOptions(w);
  $("#gm-prog").textContent = `Question ${G.i + 1} of ${G.qs.length} · Score ${G.score}`;
  $("#gm-bar").style.width = (G.i / G.qs.length * 100) + "%";
  $("#gm-clue").textContent = w.def;
  $("#gm-opts").innerHTML = G.opts.map((o, k) => `<div class="gopt"><button class="gans" data-k="${k}">${esc(o.term)}</button><button class="gspk" data-s="${k}" aria-label="Listen to ${esc(o.term)}">🔊</button></div>`).join("");
  $("#gm-fb").hidden = true; $("#gm-next").hidden = true;
}
$("#gm-opts").onclick = e => {
  const sp = e.target.closest("[data-s]"); if (sp) { say(G.opts[sp.dataset.s].term); return; } // hear an option
  const b = e.target.closest("[data-k]"); if (!b || G.done) return; G.done = true;
  const w = G.w, ok = G.opts[b.dataset.k].id === w.id;
  speakFeedback(ok);
  document.querySelectorAll("#gm-opts .gans").forEach((x, k) => { x.disabled = true; if (G.opts[k].id === w.id) x.classList.add("right"); });
  if (ok) G.score++; else { b.classList.add("wrong"); G.wrong.push(w.id); }
  logMistake(w.id, ok); srsResult(w.id, ok);
  speakFeedback(ok);
  $("#gm-fb").innerHTML = (ok ? "<b>Correct!</b> " : `<b>Not quite.</b> The answer is “${esc(w.term)}”. `) + esc([w.roman, w.pron].filter(Boolean).join(" · ")) +
    `<br><em>${esc(w.ex)}${w.extr ? " (" + esc(w.extr) + ")" : ""}</em><div class="row left"><button class="btn" data-gsay="term">Listen</button><button class="btn" data-gsay="ex">Listen sentence</button></div><img id="gm-pic" class="pic-sm" alt="" hidden>`;
  setPic($("#gm-pic"), w); $("#gm-fb").hidden = false; $("#gm-next").hidden = false;
  $("#gm-next").textContent = G.i === G.qs.length - 1 ? "See results" : "Next question";
};
$("#gm-fb").onclick = e => { const b = e.target.closest("[data-gsay]"); if (b) say(G.w[b.dataset.gsay]); };

$("#gm-next").onclick = () => {
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  if (++G.i < G.qs.length) return askGame();
  $("#gm-play").hidden = true; $("#gm-end").hidden = false; touch();
  $("#gm-score").textContent = `${G.score}/${G.qs.length} (${Math.round(G.score / G.qs.length * 100)}%)`;
  $("#gm-note").textContent = G.wrong.length ? `Words to review: ${G.wrong.map(id => words.find(w => w.id === id)?.term).join(", ")}` : "Perfect score. Great work!";
  $("#gm-retry").hidden = !G.wrong.length;
};
$("#gm-start").onclick = () => startGame(); $("#gm-retry").onclick = () => startGame(G.wrong); $("#gm-again").onclick = () => show("game", true);

/* ===== 8a2. SPEAK THE WORD (voice game: English clue, say the word) ===== */
let S = {};
const getSR = () => window.SpeechRecognition || window.webkitSpeechRecognition; // voice recognition (Chrome, Edge...)
const cleanSp = (t, keepBrackets) => String(t || "").toLowerCase().replace(keepBrackets ? /[~.,!?'"“”‘’\-\s]/g : /\([^)]*\)|[~.,!?'"“”‘’\-\s]/g, "");
function lev(a, b) { // how many letters differ between two words
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
function targetsOf(w) { // the words that count as right (a term like "이것 / 이거" accepts either part)
  return [...new Set([...String(w.term).split("/").flatMap(p => [cleanSp(p, false), cleanSp(p, true)]), ...(w.alt || []).map(a => cleanSp(a, true))].filter(Boolean))];
}
function isMatch(w, heard) { // forgiving: close matches count
  const h = cleanSp(heard, true); if (!h) return false;
  return targetsOf(w).some(t => h === t || (t.length >= 2 && h.includes(t)) || (t.length >= 4 && lev(h, t) <= 1) || (t.length >= 8 && lev(h, t) <= 2));
}
function startSpeak(ids) {
  const msg = $("#sp-msg"); msg.textContent = "";
  if (!ids && !PS.ready()) { msg.textContent = "Pick a section and a class first."; return; }
  const pool = ids ? words.filter(w => ids.includes(w.id)) : words.filter(w => sec(w) === PS.sec && cl(w) === +PS.cls);
  if (!pool.length) { msg.textContent = "No words in this class yet."; return; }
  S = { qs: shuffle(pool).slice(0, 10), i: 0, score: 0, wrong: [], typing: !getSR(), reason: getSR() ? "" : "Voice is not supported in this browser. Type the answer instead (try Chrome or Edge for voice)." };
  $("#sp-setup").hidden = true; $("#sp-end").hidden = true; $("#sp-play").hidden = false; askSpeak();
}
function showSpeakMode() { // microphone button, or the Type instead box
  $("#sp-mic-row").hidden = S.typing || S.done; $("#sp-type").hidden = !S.typing || S.done;
  $("#sp-typemsg").textContent = S.reason;
}
function askSpeak() {
  const w = S.qs[S.i]; S.w = w; S.tries = 0; S.done = false; S.listening = false;
  $("#sp-prog").textContent = `Question ${S.i + 1} of ${S.qs.length} · Score ${S.score}`;
  $("#sp-bar").style.width = (S.i / S.qs.length * 100) + "%";
  $("#sp-clue").textContent = w.def; $("#sp-tries").textContent = "You have 2 tries."; $("#sp-heard").textContent = "";
  $("#sp-input").value = ""; $("#sp-fb").hidden = true; $("#sp-next").hidden = true;
  $("#sp-mic").disabled = false; $("#sp-mic").textContent = "🎤 Speak"; showSpeakMode();
}
function listenOnce(done) { // listens once, in Korean or English
  let finished = false; const fin = (a, e) => { if (!finished) { finished = true; done(a, e); } };
  try {
    const r = new (getSR())(); r.lang = lang === "ko" ? "ko-KR" : "en-US"; r.interimResults = false; r.continuous = false; r.maxAlternatives = 5;
    r.onresult = e => fin([...e.results[0]].map(a => a.transcript));
    r.onerror = e => fin(null, e.error);
    r.onend = () => fin([], "no-speech");
    r.start();
  } catch (err) { fin(null, "start-failed"); }
}
function checkSpeak(alts) { // called with what was heard (or typed)
  if (S.done) return;
  const ok = alts.some(a => isMatch(S.w, a));
  $("#sp-heard").textContent = alts[0] ? `I heard: “${alts[0]}”` : "";
  if (ok) return endSpeak(true);
  if (++S.tries >= 2) return endSpeak(false);
  $("#sp-tries").textContent = "Not quite. You have 1 try left.";
}
function endSpeak(ok) {
  const w = S.w; S.done = true;
  if (ok) S.score++; else S.wrong.push(w.id);
  speakFeedback(ok);
  $("#sp-fb").innerHTML = (ok ? "<b>Correct!</b> " : `<b>The answer is “${esc(w.term)}”.</b> `) + esc([w.roman, w.pron].filter(Boolean).join(" · ")) +
    `<br><em>${esc(w.ex)}${w.extr ? " (" + esc(w.extr) + ")" : ""}</em><div class="row left"><button class="btn" data-ssay="term">Listen</button><button class="btn" data-ssay="ex">Listen sentence</button></div><img id="sp-pic" class="pic-sm" alt="" hidden>`;
  setPic($("#sp-pic"), w); $("#sp-fb").hidden = false; $("#sp-next").hidden = false; $("#sp-tries").textContent = "";
  $("#sp-next").textContent = S.i === S.qs.length - 1 ? "See results" : "Next question"; showSpeakMode();
}
$("#sp-mic").onclick = () => {
  if (S.done || S.listening) return; S.listening = true; $("#sp-mic").disabled = true; $("#sp-mic").textContent = "🎤 Listening…";
  listenOnce((alts, err) => {
    S.listening = false; $("#sp-mic").disabled = false; $("#sp-mic").textContent = "🎤 Speak";
    if (err === "no-speech") { $("#sp-heard").textContent = "I did not hear anything. Press Speak and try again."; return; }
    if (err) { // microphone blocked, no microphone, no internet...
      S.typing = true; S.reason = err === "not-allowed" || err === "service-not-allowed" ? "The microphone is blocked. Allow it in the browser, or type the answer instead." : "Voice did not work here. Type the answer instead."; showSpeakMode(); return;
    }
    checkSpeak(alts);
  });
};
$("#sp-check").onclick = () => { const v = $("#sp-input").value.trim(); if (v) { checkSpeak([v]); $("#sp-input").value = ""; } };
$("#sp-input").onkeydown = e => { if (e.key === "Enter") $("#sp-check").click(); };
$("#sp-fb").onclick = e => { const b = e.target.closest("[data-ssay]"); if (b) say(S.w[b.dataset.ssay]); };

$("#sp-next").onclick = () => {
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  if (++S.i < S.qs.length) return askSpeak();
  $("#sp-play").hidden = true; $("#sp-end").hidden = false; touch();
  $("#sp-score").textContent = `${S.score}/${S.qs.length} (${Math.round(S.score / S.qs.length * 100)}%)`;
  $("#sp-note").textContent = S.wrong.length ? `Words to practise: ${S.wrong.map(id => words.find(w => w.id === id)?.term).join(", ")}` : "Perfect score. Great work!";
  $("#sp-retry").hidden = !S.wrong.length;
};
$("#sp-start").onclick = () => startSpeak(); $("#sp-retry").onclick = () => startSpeak(S.wrong); $("#sp-again").onclick = () => show("speak", true);

/* ===== 8b. VERBS (learn, flashcards, quiz) ===== */
const TENSES_KO = ["present", "past", "future"], TENSES_EN = ["present", "past", "future", "participle"]; // English verbs also have a past participle (go, went, gone)
let TENSES = TENSES_KO;
const TLABEL = { present: "Present (now)", past: "Past (before)", future: "Future (later)", participle: "Past participle (with have or has)" };
const allVerbs = () => DEFAULT_VERBS[lang];
const verbList = () => allVerbs().filter(v => v.level === VLV && (v.cls || 1) === +VCL); // verbs of the chosen level and class
const vpron = v => [v.roman, v.pron].filter(Boolean).join(" · "); // pronunciation of the main verb
const fillS = t => t[0].replace("___", t[1]); // sentence with the answer filled in
let VT = "learn";
/* Verbs: pick a level, then a class (applies to Learn, Flashcards and Quiz) */
let VLV = "", VCL = "";
const className = n => (typeof VERB_CLASS_NAMES !== "undefined" && VERB_CLASS_NAMES[lang]?.[VLV]?.[n]) || ""; // topic name of a class
function renderVChips() {
  const nums = [...new Set(allVerbs().filter(v => v.level === VLV).map(v => v.cls || 1))].sort((a, b) => a - b);
  if (!nums.includes(+VCL)) VCL = "";
  $("#vlv-chips").innerHTML = verbLevelTiles();
  $("#vcl-chips").innerHTML = ""; $("#vcl-chips").hidden = true; // classes open inside the level list
}
$("#vlv-chips").onclick = e => { const b = e.target.closest("[data-vlv]"); if (b) openPath("verb", b.dataset.vlv); }; // a level opens its path page

function showVT(v) { // switch between the three small tabs
  VT = v;
  document.querySelectorAll("[data-vt]").forEach(b => b.classList.toggle("on", b.dataset.vt === v));
  renderVChips();
  const ready = VLV && VCL && $("#v-verbs").classList.contains("cm"); $("#vb-empty").hidden = !!ready; // verbs show only inside a class page
  $("#vb-learn").hidden = !ready || v !== "learn"; $("#vb-flash").hidden = !ready || v !== "flash"; $("#vb-quiz").hidden = !ready || v !== "quiz"; $("#vb-drill").hidden = !ready || v !== "drill";
  if (!ready) return; // nothing until a level and a class are picked
  if (v === "learn") renderVerbs();
  if (v === "flash") buildVF();
  if (v === "drill") drNext();
  if (v === "quiz") { $("#vq-setup").hidden = false; $("#vq-play").hidden = true; $("#vq-end").hidden = true; }
}
document.querySelectorAll("[data-vt]").forEach(b => b.onclick = () => showVT(b.dataset.vt));

/* ----- VERB DRILL: type the form of a verb in a given tense (Korean uses the polite form) ----- */
let DR = null;
const DR_NAME = { present: "present (now)", past: "past (before)", future: "future (later)", participle: "past participle" };
const drNorm = s => String(s).replace(/\s+/g, "").toLowerCase();
function drNext() {
  const list = verbList(); if (!list.length) return;
  const v = list[Math.floor(Math.random() * list.length)], t = TENSES[Math.floor(Math.random() * TENSES.length)];
  DR = { v, t, done: false };
  $("#dr-q").textContent = `Write the ${lang === "ko" ? "polite " : ""}${DR_NAME[t]} form of ${v.base}`;
  $("#dr-hint").textContent = [v.meaning, vpron(v)].filter(Boolean).join(" · ");
  $("#dr-in").value = ""; $("#dr-in").disabled = false; $("#dr-fb").textContent = "";
  $("#dr-check").hidden = false; $("#dr-next").hidden = true; $("#dr-say").hidden = true; $("#dr-in").focus();
}
function drCheck() {
  if (!DR || DR.done || !drNorm($("#dr-in").value)) return;
  const answer = DR.v[DR.t], ok = drNorm($("#dr-in").value) === drNorm(answer);
  DR.done = true; touch();
  $("#dr-fb").textContent = ok ? `✓ Correct: ${answer}` : `✗ Not quite. The answer is: ${answer}`;
  $("#dr-in").disabled = true; $("#dr-check").hidden = true; $("#dr-next").hidden = false; $("#dr-say").hidden = false;
}
$("#dr-check").onclick = drCheck;
$("#dr-next").onclick = drNext;
$("#dr-say").onclick = () => DR && say(DR.v[DR.t]);
$("#dr-in").onkeydown = e => { if (e.key === "Enter") drCheck(); };

/* Verbs: Learn */
const verbCardHTML = v => `<article class="word vcard"><img class="pic" src="${esc(encodeURI(picBase(v)))}.png" data-n="${esc(picBase(v))}" data-i="0" onerror="picErr(this)" alt="${esc(v.base)}" loading="lazy"><h3>
    ${esc(v.base)}${vpron(v) ? `<small class="muted">${esc(vpron(v))}</small>` : ""}<small class="muted">${esc(v.meaning)}</small></h3>
    <div class="acts"><button data-speak="${esc(v.base)}">Listen</button><button data-loop="${esc(v.id)}">Loop ×5</button></div>` + TENSES.map(t => `
    <div class="vrow"><b>${TLABEL[t]}</b><span>${esc(v[t])}</span></div>
    <p class="ex">${esc(fillS(v.ex[t]))}${v.ex[t][2] ? "<br>" + esc(v.ex[t][2]) : ""} <button class="mini" data-speak="${esc(fillS(v.ex[t]))}">Listen</button></p>`).join("") + "</article>";
function renderVerbs() { $("#vb-grid").innerHTML = verbList().map(verbCardHTML).join(""); }
$("#vb-grid").onclick = e => {
  const l = e.target.closest("[data-loop]"); if (l) { const v = allVerbs().find(x => x.id === l.dataset.loop); if (v) loopVerb(v, l); return; }
  const b = e.target.closest("[data-speak]"); if (b) say(b.dataset.speak);
};

/* Verbs: Flashcards (every verb in every tense) */
let vdeck = [], vi = 0;
function buildVF() { vdeck = verbList().flatMap(v => TENSES.map(t => ({ v, t }))); vi = 0; drawVF(); }
function drawVF() {
  stopLoop();
  const { v, t } = vdeck[vi], card = $("#vf-card"), was = card.classList.contains("flipped");
  card.classList.remove("flipped");
  $("#vf-count").textContent = `Card ${vi + 1} of ${vdeck.length}` + (vmarks[vmKey(vdeck[vi].v, vdeck[vi].t)] === "known" ? " · Known ✓" : vmarks[vmKey(vdeck[vi].v, vdeck[vi].t)] === "practice" ? " · Need practice" : "");
  $("#vf-tense").textContent = TLABEL[t]; $("#vf-term").textContent = v.base; $("#vf-pron").textContent = vpron(v); $("#vf-meaning").textContent = v.meaning;
  clearTimeout(drawVF.t);
  const back = () => { $("#vf-label").textContent = TLABEL[t]; $("#vf-form").textContent = v[t]; $("#vf-ex").textContent = fillS(v.ex[t]) + (v.ex[t][2] ? ` (${v.ex[t][2]})` : ""); setPic($("#vf-pic"), v); };
  if (was) drawVF.t = setTimeout(back, 300); else back(); // back is filled after the card has turned away
}
$("#vf-card").onclick = () => $("#vf-card").classList.toggle("flipped");
$("#vf-next").onclick = () => { vi = (vi + 1) % vdeck.length; drawVF(); };
$("#vf-prev").onclick = () => { vi = (vi - 1 + vdeck.length) % vdeck.length; drawVF(); };
$("#vf-shuffle").onclick = () => { vdeck = shuffle(vdeck); vi = 0; drawVF(); toast("Cards shuffled"); };
$("#vf-say").onclick = () => { const { v, t } = vdeck[vi]; say(fillS(v.ex[t])); };
$("#vf-say-v").onclick = () => say(vdeck[vi].v.base);
$("#vf-loop").onclick = e => loopVerb(vdeck[vi].v, e.currentTarget);

/* Verbs: Quiz (the question is the verb, pick its English meaning from 4 choices) */
let VQ = {};
const meaningKeys = m => String(m || "").toLowerCase().split(/[\/;,()]+/).map(p => p.replace(/^\s*(to|a|an|the)\s+/, "").trim()).filter(Boolean);
function startVQ() {
  const picked = shuffle(verbList()).slice(0, 10); // 10 different verbs of the chosen class
  VQ = { qs: picked.map(v => ({ v, t: TENSES[Math.floor(Math.random() * TENSES.length)] })), i: 0, score: 0, done: false };
  $("#vq-setup").hidden = true; $("#vq-end").hidden = true; $("#vq-play").hidden = false; askVQ();
}
function wrongMeanings(v) { // 3 wrong choices: same class first, then same level, then any verb. Never a meaning that also fits the right answer.
  const keys = new Set(meaningKeys(v.meaning)), seen = new Set([String(v.meaning).toLowerCase()]), out = [];
  const same = verbList(), lvl = allVerbs().filter(x => x.level === v.level), rest = allVerbs();
  for (const x of [...shuffle(same), ...shuffle(lvl), ...shuffle(rest)]) {
    if (out.length === 3) break; if (x.id === v.id) continue;
    const m = String(x.meaning).toLowerCase(); if (seen.has(m) || meaningKeys(x.meaning).some(k => keys.has(k))) continue;
    seen.add(m); out.push(x.meaning);
  }
  return out;
}
function askVQ() {
  const { v, t } = VQ.qs[VQ.i]; VQ.done = false;
  VQ.opts = shuffle([v.meaning, ...wrongMeanings(v)]);
  $("#vq-prog").textContent = `Question ${VQ.i + 1} of ${VQ.qs.length} · Score ${VQ.score}`;
  $("#vq-bar").style.width = (VQ.i / VQ.qs.length * 100) + "%";
  $("#vq-q").textContent = v.base;
  $("#vq-hint").innerHTML = `${esc(vpron(v))}<br><em>${esc(v.ex[t][0])}</em><div class="row left"><button class="btn" data-vsay="verb">Listen verb</button><button class="btn" data-vsay="sentence">Listen sentence</button></div>`;
  $("#vq-opts").innerHTML = VQ.opts.map((o, k) => `<button data-k="${k}">${esc(o)}</button>`).join("");
  $("#vq-fb").hidden = true; $("#vq-next").hidden = true;
}
$("#vq-opts").onclick = e => {
  const b = e.target.closest("button"); if (!b || VQ.done) return; VQ.done = true;
  const { v, t } = VQ.qs[VQ.i], ok = VQ.opts[b.dataset.k] === v.meaning;
  [...$("#vq-opts").children].forEach((x, k) => { x.disabled = true; if (VQ.opts[k] === v.meaning) x.classList.add("right"); });
  if (ok) VQ.score++; else b.classList.add("wrong");
  const forms = TENSES.map(x => `${TLABEL[x].split(" (")[0]}: <b>${esc(v[x])}</b>`).join(" · ");
  $("#vq-fb").innerHTML = (ok ? `<b>Correct!</b> “${esc(v.base)}” means “${esc(v.meaning)}”.` : `<b>Not quite.</b> “${esc(v.base)}” means “${esc(v.meaning)}”.`) + `<br>${forms}<br><em>${esc(fillS(v.ex[t]))}${v.ex[t][2] ? " (" + esc(v.ex[t][2]) + ")" : ""}</em><div class="row left"><button class="btn" data-vsay="verb">Listen verb</button><button class="btn" data-vsay="sentence">Listen sentence</button></div>`;
  $("#vq-fb").insertAdjacentHTML("beforeend", '<img id="vq-pic" class="pic-sm" alt="">');
  setPic($("#vq-pic"), v);
  $("#vq-fb").hidden = false; $("#vq-next").hidden = false;
  $("#vq-next").textContent = VQ.i === VQ.qs.length - 1 ? "See results" : "Next question";
};
$("#vq-next").onclick = () => {
  if (++VQ.i < VQ.qs.length) return askVQ();
  $("#vq-play").hidden = true; $("#vq-end").hidden = false;
  $("#vq-score").textContent = `${VQ.score}/${VQ.qs.length} (${Math.round(VQ.score / VQ.qs.length * 100)}%)`; touch();
};
$("#vq-start").onclick = startVQ; $("#vq-again").onclick = startVQ;
$("#vq-fb").onclick = e => { const b = e.target.closest("[data-vsay]"); if (!b) return; const { v, t } = VQ.qs[VQ.i]; say(b.dataset.vsay === "verb" ? v.base : fillS(v.ex[t])); }; // Listen buttons in the feedback box

/* ===== 5d. PATH PAGE: a colorful path of classes (one round button per class) ===== */
const PATH = { kind: "word", group: "", back: "learn", act: "" }; // act = "" for Learn, or flash / quiz / game / speak for the Practise pages
const ACTNAME = { flash: "Flashcards", quiz: "Quiz", game: "Game", speak: "Speak" };
const PATHCOL = { "Course Vocab": "#c026d3", "Mixed vocabulary": "#0d9488", Noun: "#2563eb", Pronoun: "#7c3aed", Adjective: "#ea580c", Adverb: "#db2777", Preposition: "#0891b2", Conjunction: "#ca8a04", Interjection: "#dc2626", Phrase: "#4f46e5", Number: "#65a30d", Beginner: "#f0604f", Intermediate: "#9333ea", Advanced: "#0284c7" };
const PATHICON = { "Course Vocab": "🎓", "Mixed vocabulary": "🌈", Noun: "🏷️", Pronoun: "👤", Adjective: "🎨", Adverb: "🚀", Preposition: "🔗", Conjunction: "🧩", Interjection: "💥", Phrase: "💬", Number: "🔢", Beginner: "🌱", Intermediate: "🌿", Advanced: "🌳" };
// the emoji inside a class button comes from the class name (edit the words here to change an emoji)
const EMOJI_RULES = [[/emergenc/i, "🚨"], [/greeting|goodbye/i, "👋"], [/polite|apolog/i, "🙏"], [/respons|conversation|talk|listen/i, "💬"], [/think|know/i, "🧠"], [/office|public/i, "🏛️"], [/people|family/i, "👪"], [/body|health/i, "🩺"], [/cloth|accessor|wear/i, "👕"], [/food|dining|cook|drink/i, "🍜"], [/difficult|quality|condition|compar|situation/i, "⚖️"], [/shop|money|buy|price/i, "🛍️"], [/weather|sense/i, "🌦️"], [/media|tech/i, "📱"], [/transport/i, "🚌"], [/fruit|vegetable/i, "🍎"], [/nature|landscape/i, "🌳"], [/kitchen|table/i, "🍽️"], [/interrog|indefinite|question/i, "❓"], [/school|study|work|occupation/i, "🎒"], [/time|day parts|frequency|order/i, "⏰"], [/travel|meeting/i, "✈️"], [/place|home|world/i, "🏠"], [/direction|location|position|manner|connection/i, "🧭"], [/size|amount|weight|speed|distance|quantity|degree/i, "📏"], [/taste|look/i, "😋"], [/character/i, "🙂"], [/feel|love|emotion/i, "💖"], [/particle|grammar/i, "🔗"], [/pronoun/i, "👤"], [/number|sino|native/i, "🔢"], [/\bsports?\b|life/i, "⚽"], [/animal/i, "🦁"], [/thing|object|item|around/i, "📦"], [/daily|activit|action/i, "☀️"], [/opposite|adjective/i, "↔️"], [/start|basic/i, "🌱"]];
const EMOJI_FALLBACK = ["⭐", "🎯", "🧩", "🌟", "🎈", "🍀", "🔮", "🎲"];
const classEmoji = (name, n) => { for (const [re, e] of EMOJI_RULES) if (re.test(name || "")) return e; return EMOJI_FALLBACK[(n - 1) % EMOJI_FALLBACK.length]; };
const hexGlow = (hex, a) => { const v = parseInt(hex.slice(1), 16); return `rgba(${v >> 16},${(v >> 8) & 255},${v & 255},${a})`; };
const vmKey = (v, t) => "vm:" + v.id + ":" + t; // key of a verb card mark (verb + tense)
const verbClassName = (g, n) => (typeof VERB_CLASS_NAMES !== "undefined" && VERB_CLASS_NAMES[lang]?.[g]?.[n]) || "";
function classInfo(kind, g, n) { // how many words (or verb cards) of a class are known
  if (kind === "verb") {
    const vs = allVerbs().filter(v => v.level === g && (v.cls || 1) === n), total = vs.length * TENSES.length;
    const known = vs.reduce((a, v) => a + TENSES.filter(t => vmarks[vmKey(v, t)] === "known").length, 0);
    return { total, known, done: total > 0 && known === total };
  }
  const ws = words.filter(w => sec(w) === g && cl(w) === n), known = ws.filter(w => w.status === "known").length;
  return { total: ws.length, known, done: ws.length > 0 && known === ws.length, at: g === "Course Vocab" ? 0.5 : UNLOCK_AT };
}
const classDone = (kind, g, n) => classInfo(kind, g, n).done;
const UNLOCK_AT = 0.7; // the next class opens when this share of a class is known (the star needs 100%)
const needMore = info => Math.max(0, Math.ceil(info.total * (info.at || UNLOCK_AT)) - info.known); // words (or cards) still needed to open the next class
const classStatus = (kind, g, n) => { const i = classInfo(kind, g, n); return { done: i.done, open: i.total > 0 && needMore(i) === 0 }; };
function pathClasses(kind, g) { // every class of a topic with its state: done, current, open or locked
  const nums = [...new Set(kind === "verb" ? allVerbs().filter(v => v.level === g).map(v => v.cls || 1) : words.filter(w => sec(w) === g).map(cl))].sort((a, b) => a - b);
  let prev = null, prevOpens = true, prevNeed = 0;
  const out = nums.map(n => {
    const info = classInfo(kind, g, n), need = needMore(info), state = info.done ? "done" : prevOpens ? "open" : "locked";
    const o = { n, ...info, state, prev, prevNeed, need, name: kind === "verb" ? verbClassName(g, n) : wordClassName(g, n) };
    prev = n; prevNeed = need; prevOpens = info.total > 0 && need === 0; return o;
  });
  const first = out.find(c => c.state === "open"); if (first) first.state = "current"; // the first open class gets the Start / Continue bubble
  return out;
}
const tileHTML = (attr, key, name, icon, color, sub, pct) => `<button class="ptile" ${attr}="${esc(key)}" style="--pc:${color}"><span class="pt-ic" aria-hidden="true">${icon}</span><strong>${esc(name)}</strong><small>${esc(sub)}</small><i class="pt-bar"><b style="width:${pct}%"></b></i></button>`;
function renderSecTiles(box = "#lv-chips") { // big colorful tiles (Learn page and the Practise pages)
  $(box).innerHTML = SECTIONS.filter(x => x !== "Number" || lang === "ko").map(x => {
    const ws = words.filter(w => sec(w) === x); if (!ws.length) return "";
    const k = ws.filter(w => w.status === "known").length, c = new Set(ws.map(cl)).size;
    return tileHTML("data-sec", x, x, PATHICON[x], PATHCOL[x], `${c} ${c === 1 ? "class" : "classes"} · ${k}/${ws.length} known`, Math.round(k / ws.length * 100));
  }).join("");
}
PL.render = renderSecTiles; // the old section list is replaced by the tiles
$("#lv-chips").onclick = e => { const b = e.target.closest("[data-sec]"); if (b) openPath("word", b.dataset.sec); };
function verbLevelTiles() { // big colorful tiles on the Verbs page
  return ["Beginner", "Intermediate", "Advanced"].map(l => {
    const vs = allVerbs().filter(v => v.level === l); if (!vs.length) return "";
    const known = vs.reduce((a, v) => a + TENSES.filter(t => vmarks[vmKey(v, t)] === "known").length, 0), cards = vs.length * TENSES.length, c = new Set(vs.map(v => v.cls || 1)).size;
    return tileHTML("data-vlv", l, l, PATHICON[l], PATHCOL[l], `${c} classes · ${vs.length} verbs`, Math.round(known / cards * 100));
  }).join("");
}
const PATH_DX = [0, 46, 74, 46, 0, -46, -74, -46]; // sideways steps that make the path wind
const LOCK_SVG = '<svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true"><path d="M7 10V8a5 5 0 0 1 10 0v2h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h1zm2 0h6V8a3 3 0 0 0-6 0v2z" fill="currentColor"/></svg>';
function renderPath() {
  const verb = PATH.kind === "verb", g = PATH.group, col = PATHCOL[g] || "#0d9488", list = pathClasses(PATH.kind, g), page = $("#v-path");
  page.style.setProperty("--pc", col); page.style.setProperty("--pg", hexGlow(col, 0.3));
  const done = list.filter(c => c.state === "done").length, tw = list.reduce((a, c) => a + c.total, 0), tk = list.reduce((a, c) => a + c.known, 0);
  $("#pp-crumb").textContent = PATH.act ? "Practise · " + ACTNAME[PATH.act] : verb ? "Verbs" : "Learn";
  $("#pp-title").textContent = (PATHICON[g] || "") + " " + (verb ? g + " verbs" : g);
  $("#pp-sub").textContent = `${done} of ${list.length} classes done · ${tk} of ${tw} ${verb ? "cards" : "words"} known`;
  $("#pp-bar").style.width = (tw ? tk / tw * 100 : 0) + "%";
  const days = prog.streak || 0; $("#pp-streak").textContent = lang === "ko" ? `${days}일` : `${days} ${days === 1 ? "day" : "days"}`;
  $("#pp-list").innerHTML = list.length ? list.map((c, i) => {
    const pct = c.total ? Math.round(c.known / c.total * 100) : 0, label = `Class ${c.n}${c.name ? ". " + c.name : ""}`;
    const status = c.state === "done" ? "done" : c.state === "locked" ? "locked" : pct + "% known";
    return `<li class="pnode ${c.state}" style="--dx:${PATH_DX[i % 8]}px;--i:${i}">
      ${c.state === "current" ? `<span class="pbub">${c.known ? "Continue" : "Start"}</span>` : ""}
      <button class="pbtn" data-n="${c.n}" data-prev="${c.prev ?? ""}" data-need="${c.prevNeed ?? 0}" aria-label="${esc(label)}, ${status}">
        ${c.state === "current" || (c.state === "open" && c.known) ? `<svg class="pring" viewBox="0 0 100 100" aria-hidden="true"><circle class="t" cx="50" cy="50" r="46" pathLength="100"/><circle class="p" cx="50" cy="50" r="46" pathLength="100" style="stroke-dasharray:${pct} 100"/></svg>` : ""}
        ${c.state === "locked" ? `<span class="pe lock">${LOCK_SVG}</span>` : `<span class="pe" aria-hidden="true">${classEmoji(c.name, c.n)}</span>`}
        ${c.state === "done" ? '<span class="pstar" aria-hidden="true">★</span>' : ""}
      </button>
      <div class="plabel"><b>Class ${c.n}</b>${c.name ? `<span>${esc(c.name)}</span>` : ""}<small>${c.known}/${c.total} known</small></div></li>`;
  }).join("") : `<li class="empty">No ${verb ? "verbs" : "words"} here yet.</li>`;
}
$("#pp-list").onclick = e => {
  const b = e.target.closest(".pbtn"); if (!b) return; const li = b.closest(".pnode"), n = +b.dataset.n;
  if (li.classList.contains("locked")) { toast(`Know ${b.dataset.need} more ${PATH.kind === "verb" ? "cards" : "words"} in Class ${b.dataset.prev} to unlock this class`); li.classList.remove("shake"); void li.offsetWidth; li.classList.add("shake"); return; }
  if (PATH.kind === "verb") enterCM("verbs", PATH.group, n); else if (PATH.act) enterCM(PATH.act, PATH.group, n); else openClass("word", PATH.group, n, true);
};
$("#pp-back").onclick = () => { if (history.state && history.state.path) history.back(); else show(PATH.back); };
function openPath(kind, group, act = "") { // act: "" (Learn) or the Practise page it was opened from
  PATH.kind = kind; PATH.group = group; PATH.act = act;
  PATH.back = ["home", "learn", "verbs", "flash", "quiz", "game", "speak"].find(n => !$("#v-" + n).hidden) || (kind === "verb" ? "verbs" : "learn");
  try { history.pushState({ path: 1, kind, group, back: PATH.back, act }, ""); } catch (e) {} // lets the browser Back button return
  renderPath(); show("path"); $("#pp-back").focus({ preventScroll: true });
}
// the Practise pages (Flashcards, Quiz, Game, Speak) show the same colorful tiles as Learn; a tile opens the path, a class opens that activity
[["flash", "#fc-secs", PF], ["quiz", "#qz-secs", PQ], ["game", "#gm-secs", PG], ["speak", "#sp-secs", PS]].forEach(([act, box, P]) => {
  P.render = () => renderSecTiles(box);
  $(box).onclick = e => { const b = e.target.closest("[data-sec]"); if (b) openPath("word", b.dataset.sec, act); };
});
/* verb flashcards: I know it / Need practice (a verb class is done when all its verb cards are known) */
function rateV(st) {
  const { v, t } = vdeck[vi], g = v.level, n = v.cls || 1, before = classStatus("verb", g, n);
  vmarks[vmKey(v, t)] = st; save(); touch(); renderNext();
  toast(classMsg("verb", g, n, before, st));
  vi = (vi + 1) % vdeck.length; drawVF();
}
$("#vf-known").onclick = () => rateV("known"); $("#vf-practice").onclick = () => rateV("practice");

/* ===== 5e. NEXT CLASS button (bottom of every class page) and the Words | Flashcards tabs ===== */
function classMsg(kind, g, n, before, st) { // what the little message says after you mark a card
  const a = classStatus(kind, g, n);
  if (!before.done && a.done) return `⭐ Class ${n} complete!`;
  if (!before.open && a.open) return "🔓 The next class is unlocked! Keep going for the star.";
  return st === "known" ? "Marked as known" : "We'll practise this one again";
}
function currentClassCtx() { // which class page is open right now
  if (CM === "verbs") return { kind: "verb", group: VLV, n: +VCL };
  if (CM) { const P = CMP[CM](); return { kind: "word", group: P.sec, n: +P.cls }; }
  if (!$("#v-class").hidden) return { kind: CP.kind, group: CP.group, n: +CP.cls };
  return null;
}
function renderNext() {
  const boxes = { class: "#v-class", flash: "#v-flash", quiz: "#v-quiz", game: "#v-game", speak: "#v-speak", verbs: "#v-verbs" };
  document.querySelectorAll(".nextcls").forEach(b => { b.hidden = true; });
  const ctx = currentClassCtx(); if (!ctx || !ctx.group) return;
  const box = document.querySelector(boxes[CM || "class"] + " .nextcls"); if (!box) return;
  const list = pathClasses(ctx.kind, ctx.group), i = list.findIndex(c => c.n === ctx.n); if (i < 0) return;
  const cur = list[i], nx = list[i + 1], unit = ctx.kind === "verb" ? "cards" : "words";
  if (!nx) box.innerHTML = `<div class="nc-box"><p class="muted">${cur.done ? "🎉 Topic finished!" : "This is the last class of this topic."}</p><button class="btn green nc-btn" data-nc="path">Back to the path</button></div>`;
  else {
    const locked = nx.state === "locked", label = `Class ${nx.n}${nx.name ? " · " + esc(nx.name) : ""}`;
    box.innerHTML = `<div class="nc-box${locked ? " locked" : ""}"><p class="muted">${locked ? `Know ${cur.need} more ${unit} in this class to unlock the next one.` : "Ready for the next class?"}</p><button class="btn green nc-btn" data-nc="next"${locked ? " disabled" : ""}>Next class: ${label} →</button></div>`;
  }
  box.hidden = false;
}
function goNext() { // opens the next class in the same kind of page (the Back button still returns to the path)
  const ctx = currentClassCtx(); if (!ctx) return;
  const list = pathClasses(ctx.kind, ctx.group), nx = list[list.findIndex(c => c.n === ctx.n) + 1];
  if (!nx || nx.state === "locked") return;
  if (CM) { try { history.replaceState({ cm: CM, group: ctx.group, n: nx.n }, ""); } catch (e) {} applyCM(CM, ctx.group, nx.n); }
  else { try { history.replaceState({ cls: 1, kind: ctx.kind, group: ctx.group, n: nx.n }, ""); } catch (e) {} Object.assign(CP, { cls: nx.n }); renderClassPage(); show("class"); }
}
document.querySelectorAll(".nextcls").forEach(box => box.onclick = e => {
  const b = e.target.closest("[data-nc]"); if (!b || b.disabled) return; const ctx = currentClassCtx();
  if (b.dataset.nc === "path") { if (ctx) openPath(ctx.kind, ctx.group, CM && CM !== "verbs" ? CM : ""); } else goNext();
});
function switchClassTab(tab) { // Words <-> Flashcards of the same class
  const ctx = currentClassCtx(); if (!ctx || ctx.kind !== "word") return;
  if (tab === "flash" && CM !== "flash") { try { history.replaceState({ cm: "flash", group: ctx.group, n: ctx.n }, ""); } catch (e) {} applyCM("flash", ctx.group, ctx.n); }
  if (tab === "words" && CM) { try { history.replaceState({ cls: 1, kind: "word", group: ctx.group, n: ctx.n }, ""); } catch (e) {} Object.assign(CP, { kind: "word", group: ctx.group, cls: ctx.n, from: "learn" }); renderClassPage(); show("class"); }
}
document.querySelectorAll(".ctabs").forEach(box => box.onclick = e => { const b = e.target.closest("[data-ct]"); if (b) switchClassTab(b.dataset.ct); });

/* ===== 8. HEADER SEARCH AND WORD POP-UP ===== */
const norm = s => String(s || "").toLowerCase();
const isLatin = s => /^[\p{Script=Latin}\p{N}\s'’\-]+$/u.test(s);                 // English letters, or Korean?
const tokensOf = s => norm(s).split(/[^\p{L}\p{N}]+/u).filter(Boolean);            // whole words of a text
const cleanQ = s => norm(s).replace(/[\s~.,!?'"“”‘’\-]/g, "");
const meaningParts = d => norm(d).split(/[\/;,()]+/).map(p => p.replace(/^\s*(to|a|an|the)\s+/, "").replace(/[.\s]+$/g, "").trim()).filter(Boolean);
const hasPhrase = (tokens, qt) => qt.length > 1 ? (" " + tokens.join(" ") + " ").includes(" " + qt.join(" ") + " ") : tokens.includes(qt[0]); // whole-word match
const termVariants = t => String(t || "").split("/").flatMap(p => [p, p.replace(/\([^)]*\)/g, "")]);
const wordEntry = w => ({ kind: "w", ref: w, terms: termVariants(w.term), romans: String(w.roman || "").split("/"), alts: w.alt || [], forms: [], meaning: w.def, examples: [w.ex, w.extr, w.col], syns: w.syn || "" });
const verbEntry = v => ({ kind: "v", ref: v, terms: [v.base], romans: [v.roman || ""], alts: [], forms: TENSES.flatMap(t => v[t].split("/")), meaning: v.meaning, examples: TENSES.flatMap(t => [fillS(v.ex[t]), v.ex[t][2] || ""]) });
function scoreEntry(e, q, latin) { // 0 = best, 9 = no match. Matches hidden inside other English words (come in "welcome") do not count.
  const qc = cleanQ(q), qt = tokensOf(q), terms = e.terms.map(cleanQ), romans = e.romans.map(cleanQ), forms = e.forms.map(cleanQ);
  if (terms.includes(qc) || romans.includes(qc) || e.alts.map(cleanQ).includes(qc) || meaningParts(e.meaning).includes(norm(q).trim())) return 0; // the exact word, digit or meaning
  if (forms.includes(qc) || (qt.length && hasPhrase(tokensOf(e.meaning), qt))) return 1;                                                   // a verb form, or the whole word in the meaning
  if (terms.some(t => t.startsWith(qc)) || forms.some(f => f.startsWith(qc)) || (qc.length >= 3 && romans.some(r => r.startsWith(qc))) || (qt.length === 1 && !/^\d+$/.test(qt[0]) && tokensOf(e.meaning).some(t => t.startsWith(qt[0])))) return 2; // starts with it
  if (!latin && (terms.some(t => t.includes(qc)) || forms.some(f => f.includes(qc)))) return 3;                                           // Korean text inside a Korean word
  if (latin && qt.length && e.syns && hasPhrase(tokensOf(e.syns), qt)) return 3; // a synonym of the word (searching "huge" also shows "big")
  const ex = e.examples.map(norm);
  if (latin ? qt.length && ex.some(x => hasPhrase(tokensOf(x), qt)) : ex.some(x => x.replace(/\s/g, "").includes(qc))) return 4;             // used in an example sentence
  return 9;
}
function searchWords(q) { // words AND verbs, best matches first
  q = norm(q).trim(); if (!q) return [];
  const latin = isLatin(q), seen = new Set();
  return [...words.map(wordEntry), ...allVerbs().map(verbEntry)].map(e => [scoreEntry(e, q, latin), e]).filter(x => x[0] < 9).filter((x, _, all) => x[0] < 4 || all.every(y => y[0] >= 4)) // example-sentence matches only show when nothing better matches
    .sort((a, b) => a[0] - b[0] || String(a[1].meaning).length - String(b[1].meaning).length)
    .filter(x => { const k = x[1].kind + "|" + (x[1].ref.term || x[1].ref.base) + "|" + keyOf(x[1].meaning); return seen.has(k) ? false : seen.add(k); })
    .slice(0, 8).map(x => x[1]);
}
const gs = $("#gsearch"), gr = $("#gresults");
function showResults() {
  if (!gs.value.trim()) { gr.hidden = true; return; }
  const list = searchWords(gs.value);
  const query = esc(gs.value);
  gr.innerHTML = list.length ? list.map(e => { const r = e.ref;
    return `<button data-kind="${e.kind}" data-id="${esc(r.id)}"><b>${esc(r.term || r.base)}</b><span>${esc(e.meaning)}</span><small>${e.kind === "v" ? "Verbs · Class " + (r.cls || 1) : esc(sec(r)) + " · Class " + cl(r)}</small></button>`; }).join("") : `<button class="link listen-btn" data-text="${query}" style="padding:10px 12px;display:block;width:100%;text-align:left;cursor:pointer;">🔊 Listen to "${query}"</button>`;
  gr.hidden = false;
}
gs.oninput = showResults; gs.onfocus = showResults;
gr.onclick = e => { 
  const b = e.target.closest("button"); 
  if (!b) return; 
  
  // Keep dropdown open and play audio if the listen button is clicked
  if (b.classList.contains("listen-btn")) {
    say(b.dataset.text);
    return;
  }
  
  gr.hidden = true; 
  setSearch(false);
  if (b.dataset.kind === "v") openVerb(allVerbs().find(v => v.id === b.dataset.id)); 
  else openWord(words.find(w => w.id === b.dataset.id)); 
};
function openWord(w) { // full word card in a pop-up
  $("#wcard").dataset.id = w.id;
  $("#wcard").innerHTML = `<img class="pic" id="w-pic" alt="" hidden>
    <div class="tags"><span class="tag">${esc(w.pos)}</span><span class="tag">${esc(sec(w))}</span><span class="tag">Class ${cl(w)}</span>${w.category ? `<span class="tag">${esc(w.category)}</span>` : ""}</div>
    <h2>${esc(w.term)} <small class="muted">${esc([w.roman, w.pron].filter(Boolean).join(" · "))}</small></h2>
    <p>${esc(w.def)}</p><p class="ex">${esc(w.ex)}${w.extr ? "<br>" + esc(w.extr) : ""}</p>${moreHTML(w)}
    <div class="row left"><button class="btn" data-say="term">Listen</button><button class="btn" data-say="ex">Listen sentence</button><button class="btn" data-say="loop">Loop ×10</button></div>`;
  setPic($("#w-pic"), w); $("#wdlg").showModal();
}
function openVerb(v) { // full verb card in the pop-up: forms and examples
  $("#wcard").dataset.id = "";
  const nm = (typeof VERB_CLASS_NAMES !== "undefined" && VERB_CLASS_NAMES[lang]?.[v.level]?.[v.cls || 1]) || "";
  $("#wcard").innerHTML = `<div class="tags"><span class="tag">Verbs</span><span class="tag">Class ${v.cls || 1}${nm ? " · " + esc(nm) : ""}</span></div>
    <h2 class="vh">${esc(v.base)}${vpron(v) ? `<small class="muted">${esc(vpron(v))}</small>` : ""}<small class="muted">${esc(v.meaning)}</small></h2>
    <div class="row left"><button class="btn" data-speak="${esc(v.base)}">Listen</button></div>` + TENSES.map(t => `
    <div class="vrow"><b>${TLABEL[t]}</b><span>${esc(v[t])}</span></div>
    <p class="ex">${esc(fillS(v.ex[t]))}${v.ex[t][2] ? "<br>" + esc(v.ex[t][2]) : ""} <button class="mini" data-speak="${esc(fillS(v.ex[t]))}">Listen</button></p>`).join("");
  $("#wdlg").showModal();
}
$("#wcard").onclick = e => { const sp = e.target.closest("[data-speak]"); if (sp) { say(sp.dataset.speak); return; } const b = e.target.closest("[data-say]"); if (!b) return; const w = words.find(w => w.id === $("#wcard").dataset.id); if (b.dataset.say === "loop") loopWord(w, b); else say(w[b.dataset.say]); };
$("#wdlg-x").onclick = () => $("#wdlg").close();
$("#wdlg").addEventListener("close", stopLoop);
$("#wdlg").onclick = e => { if (e.target.id === "wdlg") $("#wdlg").close(); }; // click outside closes

/* ===== 10. HOME PAGE EXTRAS (word of the day, hero and footer links) ===== */
function renderWotd() { // shows a different word each day
  const w = words[Math.floor(Date.now() / 864e5) % words.length], box = $("#wotd");
  if (!w) { box.innerHTML = '<p class="muted">Add a word to see it here.</p>'; return; }
  box.innerHTML = `<h3>${esc(w.term)}</h3><p class="muted">${esc([w.roman, w.pron].filter(Boolean).join(" · "))}</p><p>${esc(w.def)}</p><p class="ex">${esc(w.ex)}${w.extr ? "<br>" + esc(w.extr) : ""}</p><button class="btn" id="wotd-say">Listen</button>`;
  $("#wotd-say").onclick = () => say(w.term);
}
document.querySelectorAll("[data-go]").forEach(b => b.onclick = e => { e.preventDefault(); show(b.dataset.go); scrollTo(0, 0); }); // hero, footer, logo
document.querySelectorAll("[data-lang]").forEach(b => b.onclick = () => { setLang(b.dataset.lang); scrollTo(0, 0); }); // footer language links


/* ===== 10c. HOME: BIG SECTIONS (explore by topic, your progress, daily challenge). Colors and layout change with the language (see style.css 18). ===== */
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const afterPaint = fn => requestAnimationFrame(() => requestAnimationFrame(fn));
function countUp(el, to, suffix = "", ms = 1000) { // numbers that count up
  if (!el) return; to = Math.round(+to || 0); const id = el._cu = (el._cu || 0) + 1;
  if (reduced() || !to) { el.textContent = to + suffix; return; }
  const t0 = performance.now();
  const tick = now => { if (el._cu !== id) return; const p = Math.min(1, (now - t0) / ms); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + suffix; if (p < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}
const LEVELS = ["Beginner", "Intermediate", "Advanced"], RING = 339.29; // RING = length of the progress circle (2 x pi x 54)

/* --- your progress --- */
function studiedDays() { // days from the saved list, plus the days of the current streak (for people who studied before the calendar existed)
  const set = new Set(prog.days || []);
  if (prog.last && prog.streak > 0) { const d = new Date(prog.last); if (!isNaN(d)) for (let i = 0; i < prog.streak; i++) set.add(dayKey(new Date(d.getFullYear(), d.getMonth(), d.getDate() - i))); }
  return set;
}
function renderProgress() {
  const total = words.length, known = words.filter(w => w.status === "known").length, practice = words.filter(w => w.status === "practice").length;
  const pct = total ? Math.round(known / total * 100) : 0;
  const levels = LEVELS.map(l => { const ws = words.filter(w => (w.level || "Beginner") === l); return { l, total: ws.length, known: ws.filter(w => w.status === "known").length }; });
  const now = new Date(), t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()), dow = (t0.getDay() + 6) % 7, done = studiedDays();
  const cells = Array.from({ length: 35 }, (_, i) => { const d = new Date(t0.getFullYear(), t0.getMonth(), t0.getDate() - dow - 28 + i), k = dayKey(d);
    return `<span class="${done.has(k) ? "on " : ""}${k === dayKey(t0) ? "today " : ""}${d > t0 ? "future" : ""}" style="--d:${i}" title="${k}">${d.getDate()}</span>`; }).join("");
  const num = (id, label) => `<div class="hxp-num"><b id="${id}">0</b><span>${label}</span></div>`;
  $("#hx-progress-body").innerHTML = `<div class="hxp-wrap"><div class="hxp-top">
      <div class="hxp-ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="t" cx="60" cy="60" r="54"/><circle class="p" id="hxp-ring" cx="60" cy="60" r="54"/></svg><div class="hxp-pct"><span id="hxp-pct">0%</span><small>of words known</small></div></div>
      <div class="hxp-nums">${num("hxn-total", "words")}${num("hxn-known", "known")}${num("hxn-practice", "need practice")}${num("hxn-new", "not started")}${num("hxn-streak", "day streak")}${num("hxn-best", "best quiz")}</div>
    </div><div class="hxp-bottom">
      <h3>By level</h3><div class="hxp-levels">${levels.map(x => `<div class="hxl"><span>${x.l}</span><div class="hxl-bar"><i data-w="${x.total ? x.known / x.total * 100 : 0}"></i></div><small class="muted">${x.total ? x.known + " / " + x.total : "no words yet"}</small></div>`).join("")}</div>
      <h3>Last 5 weeks</h3><div class="hxcal-days" aria-hidden="true">${["M", "T", "W", "T", "F", "S", "S"].map(d => `<span>${d}</span>`).join("")}</div><div class="hxcal-grid" role="img" aria-label="Calendar of the days you studied">${cells}</div>
    </div></div>`;
  afterPaint(() => {
    $("#hxp-ring").style.strokeDashoffset = RING * (1 - pct / 100);
    document.querySelectorAll("#hx-progress-body .hxl-bar i").forEach(i => i.style.width = i.dataset.w + "%");
  });
  countUp($("#hxp-pct"), pct, "%", 1300);
  [["hxn-total", total], ["hxn-known", known], ["hxn-practice", practice], ["hxn-new", total - known - practice], ["hxn-streak", prog.streak], ["hxn-best", prog.best, "%"]].forEach(([id, v, sfxText]) => countUp($("#" + id), v, sfxText || ""));
}

/* --- explore by topic --- */
function renderExplore() {
  const secs = SECTIONS.map(name => ({ name, ws: words.filter(w => sec(w) === name) })).filter(x => x.ws.length);
  const cards = secs.map(x => ({ key: `data-sec="${esc(x.name)}"`, n: x.ws.length, name: x.name, small: `${new Set(x.ws.map(cl)).size} ${new Set(x.ws.map(cl)).size === 1 ? "class" : "classes"} · ${x.ws.filter(w => w.status === "known").length} known`, w: x.ws.filter(w => w.status === "known").length / x.ws.length * 100 }));
  const vs = allVerbs(); if (vs.length) cards.push({ key: 'data-verbs="1"', n: vs.length, name: "Verbs", small: `${new Set(vs.map(v => v.level)).size} levels · present, past and future`, w: null });
  $("#hx-explore-body").innerHTML = `<div class="hxc-grid">${cards.map((c, i) => `<button class="hxc" ${c.key} style="--i:${i}"><span class="hxc-n" data-n="${c.n}">0</span><strong>${esc(c.name)}</strong><small>${esc(c.small)}</small>${c.w === null ? "" : `<i class="hxc-bar"><b data-w="${c.w}"></b></i>`}<span class="hxc-go">Open →</span></button>`).join("")}</div>`;
  document.querySelectorAll("#hx-explore-body .hxc-n").forEach(el => countUp(el, el.dataset.n, "", 1100));
  afterPaint(() => document.querySelectorAll("#hx-explore-body .hxc-bar b").forEach(b => b.style.width = b.dataset.w + "%"));
}
$("#hx-explore-body").onclick = e => {
  const b = e.target.closest(".hxc"); if (!b) return;
  if (b.dataset.verbs) { show("verbs"); scrollTo(0, 0); return; }
  openPath("word", b.dataset.sec); // opens the colorful path page of this topic
};

/* --- daily challenge: 5 questions, the same set all day for each language --- */
const DKEY = "vocabvibe_daily";
let DC = { qs: [], i: 0, score: 0, opts: [], done: false, playing: false, lang: "", missed: [] };
const dailySaved = () => { const s = load(DKEY + sfx(), {}); return s.date === dayKey() ? s : null; };
function seeded(seed) { // small repeatable random generator: the same seed always gives the same numbers
  let h = 1779033703 ^ seed.length; for (let i = 0; i < seed.length; i++) { h = Math.imul(h ^ seed.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; }
  return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
}
function dailyWords() {
  const rnd = seeded(lang + dayKey()), pool = words.filter(w => w.def), out = [], used = new Set();
  while (out.length < Math.min(5, pool.length)) { const w = pool[Math.floor(rnd() * pool.length)]; if (!used.has(w.id)) { used.add(w.id); out.push(w); } }
  return out;
}
function dailyOptions(w) { // the right meaning and 3 wrong ones (same kind of word first)
  const pool = shuffle(words.filter(x => x.def && x.id !== w.id)), same = pool.filter(x => x.pos === w.pos), seen = new Set([w.def.toLowerCase()]), out = [];
  for (const x of [...same, ...pool]) { const k = x.def.toLowerCase(); if (!seen.has(k)) { seen.add(k); out.push(x.def); } if (out.length === 3) break; }
  return shuffle([w.def, ...out]);
}
function renderDailySide() {
  const s = dailySaved(), left = DC.playing && DC.lang === lang;
  $("#hxd-side").innerHTML = `<p class="hxd-date muted">${esc(dayKey())}</p>` + (s
    ? `<div class="hxd-score"><span id="hxd-today">0</span><small>/${s.total}</small></div><p>Your score today. Play again to try for a better one.</p>`
    : `<p class="hxd-big">Five quick questions.</p><p class="muted">Pick the right meaning. A new set of words appears every day.</p>`) +
    `<button class="btn green big" id="hxd-start">${left ? "Restart" : s ? "Play again" : "Start today's challenge"}</button>`;
  if (s) countUp($("#hxd-today"), s.score, "", 900);
  $("#hxd-start").onclick = startDaily;
}
function startDaily() {
  DC = { qs: dailyWords(), i: 0, score: 0, opts: [], done: false, playing: true, lang, missed: [] };
  if (!DC.qs.length) { toast("Add some words first."); return; }
  renderDailySide(); askDaily();
}
function askDaily() {
  const w = DC.qs[DC.i], n = DC.qs.length; DC.done = false; DC.opts = dailyOptions(w);
  $("#hxd-play").innerHTML = `<div class="meter"><i id="hxd-bar" style="width:${DC.i / n * 100}%"></i></div><p class="muted">Question ${DC.i + 1} of ${n} · Score ${DC.score}</p>
    <h3 class="hxd-q">${esc(w.term)}</h3><p class="muted">${esc([w.roman, w.pron].filter(Boolean).join(" · "))} <button class="mini" id="hxd-say">Listen</button></p>
    <div class="opts" id="hxd-opts">${DC.opts.map((o, k) => `<button data-k="${k}">${esc(o)}</button>`).join("")}</div><div id="hxd-fb" class="fb" hidden role="status"></div><button class="btn green" id="hxd-next" hidden>Next</button>`;
  $("#hxd-say").onclick = () => say(w.term);
}
$("#hxd-play").onclick = e => {
  const b = e.target.closest("#hxd-opts button"), n = DC.qs.length;
  if (b && !DC.done) {
    DC.done = true; const w = DC.qs[DC.i], ok = DC.opts[b.dataset.k] === w.def;
    [...$("#hxd-opts").children].forEach((x, k) => { x.disabled = true; if (DC.opts[k] === w.def) x.classList.add("right"); });
    if (ok) DC.score++; else { b.classList.add("wrong"); DC.missed.push(w); }
    $("#hxd-bar").style.width = (DC.i + 1) / n * 100 + "%"; // the bar moves
    $("#hxd-fb").innerHTML = (ok ? "<b>Correct!</b> " : `<b>Not quite.</b> ${esc(w.term)} means: `) + esc(w.def) + `<br><em>${esc(w.ex)}${w.extr ? " (" + esc(w.extr) + ")" : ""}</em>`;
    $("#hxd-fb").hidden = false; $("#hxd-next").hidden = false; $("#hxd-next").textContent = DC.i === n - 1 ? "See results" : "Next question";
  } else if (e.target.id === "hxd-next") { if (++DC.i < n) askDaily(); else finishDaily(); }
};
function finishDaily() {
  const n = DC.qs.length, s = load(DKEY + sfx(), {}), best = s.date === dayKey() ? Math.max(s.score || 0, DC.score) : DC.score;
  localStorage.setItem(DKEY + sfx(), JSON.stringify({ date: dayKey(), score: best, total: n })); DC.playing = false; touch(); window.dispatchEvent(new Event("oratorix:changed"));
  const msg = DC.score / n >= .8 ? "Excellent work!" : DC.score / n >= .5 ? "Good job. Keep going!" : "Nice try. Review these words and play again.";
  $("#hxd-play").innerHTML = `<div class="meter"><i style="width:100%"></i></div><h3 class="hxd-q">${msg}</h3><div class="hxd-score"><span id="hxd-final">0</span><small>/${n}</small></div>` +
    (DC.missed.length ? `<p class="muted">Words to review:</p><ul class="hxd-miss">${DC.missed.map(w => `<li><b>${esc(w.term)}</b> ${esc(w.def)}</li>`).join("")}</ul>` : "<p>Perfect! You got every question right.</p>");
  countUp($("#hxd-final"), DC.score, "", 900); renderDailySide(); renderProgress();
}

function renderHome() { // draws the hero numbers and the three big sections (counting numbers and moving bars start here)
  stats();
  countUp($("#s-total"), words.length); countUp($("#s-known"), words.filter(w => w.status === "known").length); countUp($("#s-best"), prog.best, "%"); countUp($("#s-streak"), prog.streak);
  renderExplore(); renderProgress();
  if (!(DC.playing && DC.lang === lang)) { DC.playing = false; $("#hxd-play").innerHTML = '<div class="hxd-dots" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><p class="muted">Press the button to start. Your questions appear here.</p>'; }
  renderDailySide();
}

/* ===== 10b. HEADER: hides when you scroll down, slides back when you scroll up ===== */
const topBar = $(".top"); let lastY = window.scrollY || 0;
window.addEventListener("scroll", () => {
  const y = window.scrollY, keep = y < 80 || document.activeElement === gs || !gr.hidden; // always visible near the top or while searching
  if (keep || y < lastY - 4) topBar.classList.remove("hide"); else if (y > lastY + 4) topBar.classList.add("hide");
  lastY = y;
}, { passive: true });
topBar.addEventListener("focusin", () => topBar.classList.remove("hide")); // keyboard users always reach the menu

/* ===== 11. LANGUAGE SWITCH AND START-UP (runs when the page opens) ===== */
function setLang(l) {
  stopLoop();
  lang = l; localStorage.setItem("vocabvibe_lang", JSON.stringify(l)); loadLang(); TENSES = lang === "en" ? TENSES_EN : TENSES_KO; document.body.dataset.lang = lang; /* the home page changes colors and layout with the language */ document.querySelectorAll(".pp-note").forEach(e => e.hidden = lang !== "en"); $("#lang").value = l; document.querySelectorAll(".dlang").forEach(b => b.classList.toggle("on", b.dataset.lang === l));
  PL.sec = PL.cls = PF.sec = PF.cls = PQ.sec = PQ.cls = PG.sec = PG.cls = PS.sec = PS.cls = ""; VLV = ""; VCL = ""; gs.value = ""; gr.hidden = true; renderPickers(); renderLearn(); stats(); renderWotd();
  const cur = ["home", "learn", "verbs", "flash", "quiz", "game", "speak", "class", "path", "profile"].find(n => !$("#v-" + n).hidden) || "home";
  show(cur === "class" ? CP.from : cur === "path" ? PATH.back : cur);
}
$("#lang").onchange = e => setLang(e.target.value);
try { history.replaceState({ base: 1 }, ""); } catch (e) {}
setLang(lang);




/* ===== 12. COURSE VOCAB (words come from data2.js) ===== */
(() => {
  const SEC = "Course Vocab";
  // first id number of each class: class 1 starts at nn1, class 2 at nn10, class 3 at nn18 ...
  const STARTS = [1,10,18,28,36,46,53,66,74,82,91,99,106,112,124,133,139,152,164,174,184,194,203,213,224,236,245,256,266,275,285,298,309,317,325,333,344,355,365,376,385,395,405,419,429,439,450,460,468,476];
  const classOf = id => { const n = parseInt(String(id).replace(/\D/g, ""), 10) || 1; let c = 1; STARTS.forEach((s, i) => { if (n >= s) c = i + 1; }); return c; };
  const taken = new Set(DEFAULT_KO.map(w => w.id));
  COURSE_WORDS.forEach(w => {
    DEFAULT_KO.push({ ...w, id: taken.has(w.id) ? "cv-" + w.id : w.id, section: SEC, cls: classOf(w.id) });
  });
  if (typeof CLASS_NAMES !== "undefined") {
    CLASS_NAMES.ko = CLASS_NAMES.ko || {};
    CLASS_NAMES.ko[SEC] = COURSE_CLASS_NAMES.ko.Noun;
  }
})();
setLang(lang);