// ===== ORATORIX KOREAN LIBRARY =====
(() => {
const $ = s => document.querySelector(s);
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};

/* ---------- Romanization (Revised Romanization with the main sound changes) ---------- */
const L = [..."ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"];
const LR = ["g","kk","n","d","tt","r","m","b","pp","s","ss","","j","jj","ch","k","t","p","h"];
const VR = ["a","ae","ya","yae","eo","e","yeo","ye","o","wa","wae","oe","yo","u","wo","we","wi","yu","eu","ui","i"];
const T = ["","ㄱ","ㄲ","ㄱㅅ","ㄴ","ㄴㅈ","ㄴㅎ","ㄷ","ㄹ","ㄹㄱ","ㄹㅁ","ㄹㅂ","ㄹㅅ","ㄹㅌ","ㄹㅍ","ㄹㅎ","ㅁ","ㅂ","ㅂㅅ","ㅅ","ㅆ","ㅇ","ㅈ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"];
const REP = { "ㄱ":"ㄱ","ㄲ":"ㄱ","ㅋ":"ㄱ","ㄱㅅ":"ㄱ","ㄴ":"ㄴ","ㄴㅈ":"ㄴ","ㄴㅎ":"ㄴ","ㄷ":"ㄷ","ㅅ":"ㄷ","ㅆ":"ㄷ","ㅈ":"ㄷ","ㅊ":"ㄷ","ㅌ":"ㄷ","ㅎ":"ㄷ","ㄹ":"ㄹ","ㄹㅂ":"ㄹ","ㄹㅅ":"ㄹ","ㄹㅌ":"ㄹ","ㄹㅎ":"ㄹ","ㄹㄱ":"ㄱ","ㄹㅁ":"ㅁ","ㅁ":"ㅁ","ㅂ":"ㅂ","ㅍ":"ㅂ","ㅂㅅ":"ㅂ","ㄹㅍ":"ㅂ","ㅇ":"ㅇ" };
const END = { "ㄱ":"k","ㄴ":"n","ㄷ":"t","ㄹ":"l","ㅁ":"m","ㅂ":"p","ㅇ":"ng" };
function word(w) {
  const s = [...w].map(ch => { const i = ch.charCodeAt(0) - 0xAC00; return { l: L[Math.floor(i / 588)], v: Math.floor(i % 588 / 28), f: T[i % 28] }; });
  const on = s.map(x => LR[L.indexOf(x.l)]);
  for (let i = 0; i < s.length; i++) {
    const a = s[i], b = s[i + 1];
    if (!a.f) continue;
    let end = REP[a.f];
    if (b) {
      if (b.l === "ㅇ") {
        if (a.f !== "ㅇ") {
          let keep = a.f.length > 1 ? a.f[0] : "", move = a.f.at(-1);
          if (move === "ㅎ") { move = keep; keep = ""; }
          end = keep;
          if (move) {
            on[i + 1] = LR[L.indexOf(move)];
            if (b.v === 20 && (move === "ㄷ" || move === "ㅌ")) on[i + 1] = move === "ㄷ" ? "j" : "ch";
          }
        }
      } else if (a.f.endsWith("ㅎ") && "ㄱㄷㅈㅅ".includes(b.l)) {
        on[i + 1] = { "ㄱ": "k", "ㄷ": "t", "ㅈ": "ch", "ㅅ": "ss" }[b.l];
        end = a.f.length > 1 ? a.f[0] : "";
      } else if (b.l === "ㅎ" && ["ㄱ","ㄷ","ㅂ","ㅈ","ㅅ"].includes(a.f)) {
        on[i + 1] = { "ㄱ": "k", "ㄷ": "t", "ㅂ": "p", "ㅈ": "ch", "ㅅ": "t" }[a.f];
        end = "";
      } else {
        const nasal = { "ㄱ": "ㅇ", "ㄷ": "ㄴ", "ㅂ": "ㅁ" };
        if (b.l === "ㄴ" || b.l === "ㅁ") end = nasal[end] || end;
        if (b.l === "ㄹ") {
          if (end === "ㄴ" || end === "ㄹ") { end = "ㄹ"; on[i + 1] = "l"; }
          else { end = nasal[end] || end; on[i + 1] = "n"; }
        }
        if (end === "ㄹ" && b.l === "ㄴ") on[i + 1] = "l";
      }
    }
    a.end = END[end] || "";
  }
  return s.map((x, i) => on[i] + VR[x.v] + (x.end || "")).join("");
}
const roman = t => /[가-힣]/.test(t) ? t.replace(/[가-힣]+/g, word) : "";

/* ---------- Data ---------- */
const PARTS = [
  [1, 6, "Hangul and First Steps", "#4de8ff", "Hunminjeongum.jpg"],
  [7, 14, "Absolute Beginners 2", "#7c9cff", "Q12601204 Seoul Library A01.jpg"],
  [15, 28, "Vocabulary Builder 1", "#c996ff", "Namdaemun Market Alley.jpg"],
  [29, 34, "Essential Grammar Level 1", "#ff8fcb", "Q12601204 Seoul Library A01.jpg"],
  [35, 44, "Conversation for Beginners", "#ff9a6b", "Myeong-dong street by night.JPG"],
  [45, 53, "Vocabulary Builder 2", "#ffd86b", "Flowery alley lined with hanok houses and red rosebush in Bukchon Hanok Village Seoul.jpg"],
  [54, 57, "Formality and Honorifics", "#7be0a0", "Gyeonghoeru (Royal Banquet Hall) at Gyeongbokgung Palace, Seoul.jpg"],
  [58, 64, "Travel Korean", "#4de8c0", "Bukchon-ro 11-gil street with hanok houses at sunrise in Bukchon Hanok Village Seoul.jpg"],
  [65, 71, "Essential Grammar Level 2", "#9fd0ff", "Gyeonghoeru (Royal Banquet Hall) at Gyeongbokgung Palace, Seoul.jpg"],
  [72, 82, "Pre-Intermediate Conversation", "#ffb3dc", "Traditional hanok houses at golden hour in Bukchon Hanok Village in Seoul.jpg"],
  [83, 90, "Practice and Review (added)", "#d0d6ff", "Myeong-dong street by night.JPG"]
];
const chapters = LIB.join("\n").split(/^#(?=\d)/m).filter(s => s.trim()).map(block => {
  const [head, ...lines] = block.trim().split("\n");
  const [num, title] = head.split("|");
  const n = parseInt(num, 10);
  return { n, title, added: num.includes("*"), lines, part: PARTS.find(p => n >= p[0] && n <= p[1]),
    text: (title + " " + lines.join(" ") + " " + roman(lines.join(" "))).toLowerCase() };
});
const pairs = line => line.slice(1).split(";").map(x => { const i = x.indexOf("="); return [x.slice(0, i), x.slice(i + 1)]; });

let done = new Set(store.get("libDone", [])), marks = new Set(store.get("libMarks", []));
const positions = store.get("libPos", {});
let current = null;

/* ---------- Sidebar ---------- */
function drawToc() {
  const q = $("#q").value.trim().toLowerCase();
  const open = new Set([...document.querySelectorAll("#toc details[open]")].map(d => d.dataset.p));
  const scroll = $("#toc").scrollTop;
  $("#toc").innerHTML = PARTS.map((p, i) => {
    const list = chapters.filter(c => c.part === p && (!q || c.text.includes(q) || String(c.n) === q));
    if (!list.length) return "";
    const isOpen = q || open.has(String(i)) || (current && current.part === p);
    return `<details data-p="${i}" ${isOpen ? "open" : ""}><summary>${p[2]} (${list.length})</summary>${list.map(c =>
      `<a href="#/c/${c.n}" style="--c:${p[3]}" ${c === current ? 'aria-current="page"' : ""}><b>${c.n}</b><span>${esc(c.title)}</span>${marks.has(c.n) ? "★" : ""}${done.has(c.n) ? "✓" : ""}</a>`).join("")}</details>`;
  }).join("") || "<p>No chapter matches that search.</p>";
  $("#toc").scrollTop = scroll;
  $("#bar").style.width = done.size / chapters.length * 100 + "%";
  $("#count").textContent = `${done.size} of ${chapters.length} chapters completed`;
}

/* ---------- Views ---------- */
const photo = f => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=1280`;

function body(c) {
  let html = "", first = true;
  const keys = [];
  c.lines.forEach(line => {
    const k = line[0];
    if (k === "=") html += `<h2>${esc(line.slice(1))}</h2>`;
    else if (k === "|") html += `<div class="table"><table><thead><tr><th>Korean</th><th>Sounds like</th><th>Meaning</th></tr></thead><tbody>${pairs(line).map(([ko, en]) =>
      `<tr><td lang="ko">${esc(ko)}<button class="say" data-say="${esc(ko)}" aria-label="Listen to ${esc(ko)}">🔊</button></td><td><i>${roman(ko) || "—"}</i></td><td>${esc(en)}</td></tr>`).join("")}</tbody></table></div>`;
    else if (k === "~") html += `<figure class="diagram" aria-label="Sentence diagram">${pairs(line).map(([ko, role]) => `<div><b lang="ko">${esc(ko)}</b><small>${esc(role)}</small></div>`).join("")}</figure>`;
    else if (k === ">") html += `<aside class="note"><strong>Remember:</strong> ${esc(line.slice(1))}</aside>`;
    else if (k === "-") keys.push(`<li>${esc(line.slice(1))}</li>`);
    else if (line.trim()) { html += `<p${first ? ' class="lead"' : ""}>${esc(line)}</p>`; first = false; }
  });
  if (c.n === 1) html += `<h2>Block diagram</h2><div class="syll" lang="ko" aria-label="h plus a plus n makes han"><span>ㅎ</span>+<span>ㅏ</span>+<span>ㄴ</span>=<span>한</span></div>`;
  return html + `<section class="keys"><h2>Key takeaways</h2><ul>${keys.join("")}</ul></section>`;
}

const shuffle = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
function quiz(c) {
  const all = [...new Map(c.lines.filter(l => l[0] === "|").flatMap(pairs)).entries()];
  if (all.length < 3) return "";
  return `<section class="quiz"><h2>Quick check</h2>${shuffle(all).slice(0, 3).map(([ko, en]) => {
    const options = shuffle([en, ...shuffle([...new Set(all.map(p => p[1]))].filter(x => x !== en)).slice(0, 2)]);
    return `<fieldset><legend lang="ko">${esc(ko)}</legend>${options.map(o => `<button class="btn" data-ok="${o === en ? 1 : 0}">${esc(o)}</button>`).join("")}</fieldset>`;
  }).join("")}<p class="result" aria-live="polite"></p></section>`;
}

function pdfLink(c) {
  if (typeof reads === "undefined") return "";
  const r = reads.find(x => x.sec === "Korean" && parseInt(x.pdf.split("/").pop(), 10) === c.n);
  return r ? `<a class="btn" href="${encodeURI(r.pdf)}" target="_blank">📄 Open your PDF</a>` : "";
}

function chapterView(c) {
  const prev = chapters[chapters.indexOf(c) - 1], next = chapters[chapters.indexOf(c) + 1];
  return `<article class="page">
    <header class="opening"><img src="${photo(c.part[4])}" alt="" onerror="this.remove()">
      <small>Chapter ${c.n} · ${c.part[2]}${c.added ? " · added chapter" : ""}</small><h1>${esc(c.title)}</h1></header>
    <div class="body">
      <div class="tools">
        <button class="btn" id="mark" aria-pressed="${marks.has(c.n)}">★ Bookmark</button>
        <button class="btn" id="done" aria-pressed="${done.has(c.n)}">✓ ${done.has(c.n) ? "Completed" : "Mark complete"}</button>
        <button class="btn" id="print">🖨 Print</button>${pdfLink(c)}
      </div>
      ${body(c)}${quiz(c)}
      <nav class="pager" aria-label="Chapter">
        ${prev ? `<a class="btn" href="#/c/${prev.n}">← ${prev.n}. ${esc(prev.title)}</a>` : `<a class="btn" href="#/contents">← Contents</a>`}
        ${next ? `<a class="btn hot" href="#/c/${next.n}">${next.n}. ${esc(next.title)} →</a>` : `<a class="btn hot" href="#/contents">All chapters →</a>`}
      </nav>
    </div></article>`;
}

const listCard = (title, list) => `<section class="card"><h2>${title}</h2><ol>${list.map(c => `<li><a href="#/c/${c.n}"><b>${c.n}</b>${esc(c.title)}${done.has(c.n) ? " ✓" : ""}</a></li>`).join("")}</ol></section>`;

function coverView() {
  const next = chapters.find(c => !done.has(c.n)) || chapters[0];
  const last = store.get("libLast", null);
  return `<section class="hero"><div><h1>The Korean Library</h1><p>${chapters.length} chapters, from your first letter to making plans with friends.</p>
    <a class="btn hot" href="#/c/${last || next.n}">${last ? "Continue chapter " + last : "Open the book"}</a> <a class="btn" href="#/contents">Table of contents</a></div>
    <a class="book" href="#/c/${next.n}" aria-label="Open chapter ${next.n}"><span><small>ORATORIX</small><b lang="ko">한국어</b><small>THE KOREAN LIBRARY</small></span></a></section>`;
}

function route() {
  if (current) positions[current.n] = lastY;
  const [, view, num] = location.hash.split("/");
  current = view === "c" ? chapters.find(c => c.n === +num) || null : null;
  const name = current ? "chapter" : view || "cover";
  if (current) { $("#view").innerHTML = chapterView(current); store.set("libLast", current.n); }
  else if (name === "contents") $("#view").innerHTML = `<h1 class="title">Table of contents</h1><div class="parts">${PARTS.map(p => listCard(p[2], chapters.filter(c => c.part === p))).join("")}</div>`;
  else if (name === "saved") $("#view").innerHTML = `<h1 class="title">Bookmarks</h1><div class="parts">${marks.size ? listCard("Saved chapters", chapters.filter(c => marks.has(c.n))) : "<p>No bookmarks yet. Open a chapter and press ★ Bookmark.</p>"}</div>`;
  else $("#view").innerHTML = coverView();
  document.title = (current ? `${current.n}. ${current.title} · ` : "") + "Oratorix Korean Library";
  document.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("on", a.dataset.nav === name));
  drawToc();
  closeMenu();
  window.scrollTo({ top: current ? positions[current.n] || 0 : 0, behavior: "instant" });
  const active = $("#toc [aria-current]");
  if (active) $("#toc").scrollTop = active.offsetTop - $("#toc").offsetTop - 80;
}

/* ---------- Events ---------- */
function toggle(set, key, n) { set.has(n) ? set.delete(n) : set.add(n); store.set(key, [...set]); drawToc(); }
$("#view").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.id === "mark") { toggle(marks, "libMarks", current.n); b.setAttribute("aria-pressed", marks.has(current.n)); }
  if (b.id === "done") { toggle(done, "libDone", current.n); b.setAttribute("aria-pressed", done.has(current.n)); b.textContent = done.has(current.n) ? "✓ Completed" : "✓ Mark complete"; }
  if (b.id === "print") print();
  if (b.dataset.say && "speechSynthesis" in window) {
    const u = new SpeechSynthesisUtterance(b.dataset.say.split("/")[0]);
    u.lang = "ko-KR";
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }
  if (b.dataset.ok) {
    const box = b.closest("fieldset");
    box.querySelectorAll("button").forEach(x => { x.disabled = true; if (x.dataset.ok === "1") x.classList.add("right"); });
    if (b.dataset.ok === "0") b.classList.add("wrong");
    else box.dataset.hit = 1;
    const quizBox = b.closest(".quiz");
    if (![...quizBox.querySelectorAll("fieldset")].some(f => !f.querySelector("button:disabled")))
      quizBox.querySelector(".result").textContent = `Score: ${quizBox.querySelectorAll("[data-hit]").length} of ${quizBox.querySelectorAll("fieldset").length}`;
  }
});
$("#q").addEventListener("input", drawToc);
function closeMenu() { $("#side").classList.remove("open"); $("#shade").hidden = true; $("#menu").setAttribute("aria-expanded", false); }
$("#menu").onclick = () => {
  const open = $("#side").classList.toggle("open");
  $("#shade").hidden = !open;
  $("#menu").setAttribute("aria-expanded", open);
};
$("#shade").onclick = closeMenu;
$("#toc").addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });
addEventListener("keydown", e => {
  if (e.key === "Escape") closeMenu();
  if (!current || e.altKey || e.ctrlKey || e.metaKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || e.target.closest(".table")) return;
  const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
  const next = step && chapters[chapters.indexOf(current) + step];
  if (next) location.hash = "#/c/" + next.n;
});

const setTheme = t => { document.documentElement.dataset.theme = t; store.set("libTheme", t); };
setTheme(store.get("libTheme", "dark"));
$("#theme").onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");

let lastY = 0;
addEventListener("scroll", () => {
  lastY = scrollY;
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#scrollbar").style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
  $("#up").classList.toggle("show", scrollY > 500);
}, { passive: true });
addEventListener("pagehide", () => { if (current) positions[current.n] = scrollY; store.set("libPos", positions); });
$("#up").onclick = () => scrollTo({ top: 0, behavior: "smooth" });
$("#credit").innerHTML = "Photographs: " + [...new Set(PARTS.map(p => p[4]))].map((f, i) => `<a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f)}">${i + 1}</a>`).join(" · ") + " (Wikimedia Commons, author and licence on each file page)";
addEventListener("hashchange", () => { if (location.hash !== "#view") route(); });
history.scrollRestoration = "manual";
route();
window.Library = { chapters, roman };
})();