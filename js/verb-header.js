/* ===== Korean verb header. Load AFTER your app script. ===== */
(() => {
  // Hangul syllable <-> [initial, vowel, final]
  const split = ch => { const c = ch.charCodeAt(0) - 0xAC00; return [Math.floor(c / 588), Math.floor(c % 588 / 28), c % 28]; };
  const join = (l, v, t) => String.fromCharCode(0xAC00 + l * 588 + v * 28 + t);
  const setLast = (s, vowel, final) => { const [l, v, t] = split(s.slice(-1)); return s.slice(0, -1) + join(l, vowel ?? v, final ?? t); };

  function conjugate(base) {
    const s = base.trim();
    if (!/[가-힣]다$/.test(s)) return null;
    const stem = s.slice(0, -1), last = stem.slice(-1), [, v, t] = split(last);
    const prev = /[가-힣]/.test(stem.slice(-2, -1)) ? split(stem.slice(-2, -1))[1] : null;
    const bright = x => [0, 2, 8].includes(x); // ㅏ ㅑ ㅗ
    let a, fut, note = "Regular verb: the stem stays the same.";
    if (t === 0) fut = setLast(stem, null, 8);
    else if (t === 8) fut = stem;
    else fut = stem + "을";

    if (last === "하") { a = stem.slice(0, -1) + "해"; note = "하다 verb: 하 changes to 해 in the present and past."; }
    else if (last === "르" && prev !== null && !/(따르|들르|치르)$/.test(stem)) {
      a = setLast(stem.slice(0, -1), null, 8) + (bright(prev) ? "라" : "러");
      note = "르 irregular: an extra ㄹ appears before 아/어.";
    } else if (t === 17 && !/[입잡좁씹뽑접업집]$/.test(stem)) {
      const open = setLast(stem, null, 0);
      a = open + (/[돕곱]$/.test(stem) ? "와" : "워"); fut = open + "울";
      note = "ㅂ irregular: ㅂ changes to 우/오 before a vowel.";
    } else if (t === 7 && /(듣|걷|묻|싣|깨닫)$/.test(stem)) {
      const x = setLast(stem, null, 8);
      a = x + (bright(v) ? "아" : "어"); fut = x + "을";
      note = "ㄷ irregular: ㄷ changes to ㄹ before a vowel.";
    } else if (t === 19 && /(짓|낫|붓|긋|잇|젓)$/.test(stem)) {
      const open = setLast(stem, null, 0);
      a = open + (bright(v) ? "아" : "어"); fut = open + "을";
      note = "ㅅ irregular: ㅅ drops before a vowel.";
    } else if (t !== 0) a = stem + (bright(v) ? "아" : "어");
    else if (stem === "푸") a = "퍼";
    else if (v === 18) { a = setLast(stem, bright(prev) ? 0 : 4); note = "ㅡ verb: ㅡ drops before 아/어."; }
    else if ([0, 1, 4, 5, 6].includes(v)) a = stem;
    else if (v === 8) a = setLast(stem, 9);
    else if (v === 13) a = setLast(stem, 14);
    else if (v === 20) a = setLast(stem, 6);
    else if (v === 11) a = setLast(stem, 10);
    else a = stem + "어";
    if (t === 8) note = "ㄹ stem: ㄹ drops in the formal present.";

    const past = setLast(a, null, 20);
    const formal = t === 0 || t === 8 ? setLast(stem, null, 17) + "니다" : stem + "습니다";
    return {
      note,
      casual: { present: a, past: past + "어", future: fut + " 거야" },
      polite: { present: a + "요", past: past + "어요", future: fut + " 거예요" },
      formal: { present: formal, past: past + "습니다", future: fut + " 것입니다" }
    };
  }

  const LEVELS = { casual: ["Casual", "반말", "For close friends and people younger than you."], polite: ["Polite", "해요체", "The everyday polite style."], formal: ["Formal", "하십시오체", "For presentations, news and work."] };
  const TIMES = { present: "Present", past: "Past", future: "Future" };
  let level = "polite", tense = "present", current = "";

  const box = document.querySelector("#kv");

  const seg = (type, items, on) => `<div class="kv-seg" role="group" aria-label="${type}">` + Object.entries(items).map(([k, x]) =>
    `<button data-${type}="${k}" aria-pressed="${k === on}">${Array.isArray(x) ? `${x[0]}<small>${x[1]}</small>` : x}</button>`).join("") + "</div>";

  function draw() {
    const list = lang === "ko" ? verbList().filter(v => conjugate(v.base)) : [];
    box.hidden = !list.length;
    if (!list.length) return;
    const v = list.find(x => x.id === current) || list[0]; current = v.id;
    const c = conjugate(v.base), form = c[level][tense];
    box.innerHTML = `<div class="kv-pick" role="group" aria-label="Choose a verb">` +
      list.map(x => `<button class="chip${x.id === v.id ? " on" : ""}" data-verb="${esc(x.id)}">${esc(x.base)}</button>`).join("") +
      `</div><div class="kv-box"><div><h2 lang="ko">${esc(v.base)}</h2><p><b>${esc(v.meaning)}</b>${vpron(v) ? ` <span class="muted">${esc(vpron(v))}</span>` : ""}</p>
      <button class="btn" data-say="${esc(v.base)}">🔊 Listen</button><p class="muted">${esc(v.note || c.note)}</p></div>
      <div>${seg("level", LEVELS, level)}${seg("tense", TIMES, tense)}
      <div class="kv-out" aria-live="polite"><strong lang="ko">${esc(form)}</strong><button class="btn" data-say="${esc(form)}">🔊 Listen</button></div>
      <p class="muted">${LEVELS[level][2]}</p></div></div>`;
  }

  box.onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    const d = b.dataset;
    if (d.say) return say(d.say);
    if (d.verb) current = d.verb;
    if (d.level) level = d.level;
    if (d.tense) tense = d.tense;
    const x = box.querySelector(".kv-pick").scrollLeft;
    draw();
    box.querySelector(".kv-pick").scrollLeft = x;
    box.querySelector(Object.entries(d).map(([k, val]) => `[data-${k}="${val}"]`).join(""))?.focus({ preventScroll: true });
  };

  const original = renderVerbs;
  renderVerbs = () => { original(); draw(); }; // your cards render as before, then the header
  if (typeof VCL !== "undefined" && VCL) draw();

  window.koConjugate = conjugate;
})();