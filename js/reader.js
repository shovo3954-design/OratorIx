const $ = s => document.querySelector(s);
document.documentElement.classList.add("js");

/* Photos: responsive sizes + credits */
const url = (f, w) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=${w}`;
const files = new Set();

document.querySelectorAll("[data-photo]").forEach(i => {
  const f = i.dataset.photo;
  files.add(f);
  i.loading = "lazy";
  i.sizes = "(max-width:860px) 100vw, 55vw";
  i.srcset = [500, 960, 1920].map(w => `${url(f, w)} ${w}w`).join(",");
  i.src = url(f, 960);
});

files.forEach(f => {
  const li = document.createElement("li");
  const a = document.createElement("a");
  a.href = "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(f);
  a.textContent = f;
  li.append(a);
  $("#credits").append(li);

  const api = "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=extmetadata&titles=File:" + encodeURIComponent(f);
  fetch(api)
    .then(r => r.json())
    .then(d => {
      const m = Object.values(d.query.pages)[0].imageinfo[0].extmetadata;
      const text = h => new DOMParser().parseFromString(h || "", "text/html").body.textContent.trim();
      li.append(` — ${text(m.Artist?.value)}, ${text(m.LicenseShortName?.value)}`);
    })
    .catch(() => li.append(" — author and licence on the file page"));
});

/* Lessons: classes 1-10 come from `reads` (js/data.js, with a fallback).
   Classes 11+ come from `newReads` (js/courses.js). Existing records always win. */
const fallback = [
  "01_Hangul_and_Syllable.pdf|Hangul and Syllables",
  "02_Consonants.pdf|Consonants",
  "03_Vowels.pdf|Vowels",
  "04_Tense_Consonants.pdf|Tense Consonants & W-glides",
  "05_Grammar_Summary.pdf|Grammar Summary",
  "06_Basic_Phrases_Summary.pdf|Basic Phrases",
  "08_Numbers_Summary.pdf|Numbers",
  "09_Time_And_Date_Summary.pdf|Time and Date",
  "10_Pronouns_Study_Guide.pdf|Pronouns",
  "11_Sentence_Structure.pdf|Sentence Structure"
].map((s, i) => {
  const [f, title] = s.split("|");
  return { id: "rd" + (i + 1), sec: "Korean", cls: i + 1, title, pdf: `pdf/Korean/${f}` };
});

const baseReads = typeof reads !== "undefined" ? reads : fallback;
const extraReads = typeof newReads !== "undefined" ? newReads : [];
const seenId = new Set();
const seenCls = new Set();

const lessons = [...baseReads, ...extraReads]
  .filter(r => r.sec === "Korean")
  .filter(r => {
    if (seenId.has(r.id) || seenCls.has(r.cls)) return false; // no duplicates
    seenId.add(r.id);
    seenCls.add(r.cls);
    return true;
  })
  .sort((a, b) => a.cls - b.cls);

/* display-names:start */
/* Titles are generated from the database identifier. The identifier itself is never changed. */
const SMALL = new Set(["and", "in", "of", "the", "to", "at", "for", "a", "an", "on", "or"]);
const KEEP = { tv: "TV", wh: "Wh" };
const FIXES = {
  11: "Sentence Structure – Present Tense",
  72: "Korean Conversation for Pre-Intermediate"
}; // punctuation that cannot be derived from underscores

const titleCase = s =>
  s
    .split(" ")
    .map((w, i) => {
      const l = w.toLowerCase();
      if (KEEP[l]) return KEEP[l];
      if (i && SMALL.has(l)) return l;
      return w.charAt(0).toUpperCase() + w.slice(1);
    })
    .join(" ");

function parseName(name, cls) {
  const rest = name.replace(/\.pdf$/i, "").replace(/^\d+_/, "");
  const m = rest.match(/^Unit_(\d+)_(.+)$/);
  return { unit: m ? +m[1] : cls, title: FIXES[cls] || titleCase((m ? m[2] : rest).replace(/_/g, " ")) };
}
/* display-names:end */

lessons.forEach(l => {
  l.name = l.name || (l.pdf || "").split("/").pop().replace(/\.pdf$/i, "");
  const p = parseName(l.name, l.cls);
  l.unit = p.unit;
  l.label = l.title || p.title;
});

/* Card art: [main glyph, floating extras, short description]. Colours come from the class number. */
const ART = {
  1: ["한", ["ㄱ", "ㅏ", "글"], "How Hangul letters sound and join into syllable blocks."],
  2: ["ㄱ", ["ㄴ", "ㅁ", "ㅅ"], "The consonants and the sounds they make."],
  3: ["ㅏ", ["ㅜ", "ㅣ", "ㅗ"], "The vowels, from ㅏ to ㅣ, and how they sound."],
  4: ["ㄲ", ["ㅃ", "ㅆ", "ㅘ"], "Tense consonants and the W-glide vowels."],
  5: ["📘", ["✏️", "🔧"], "The grammar you need, summarised on a few pages."],
  6: ["👋", ["💬", "🙏"], "Greetings, thanks and other phrases you'll use every day."],
  7: ["🔢", ["5️⃣", "🔟"], "Count and read numbers in Korean."],
  8: ["📅", ["⏰", "🕒"], "Tell the time and say dates."],
  9: ["🙋", ["👥", "💬"], "I, you, he, she and the other pronouns."],
  10: ["🧱", ["➡️", "📝"], "How words line up in a Korean sentence."],
  11: ["🧩", ["▶️", "📝"], "Build simple sentences in the present tense."],
  12: ["🔀", ["🏃", "⚡"], "Verbs that change their endings in unexpected ways."],
  13: ["✍️", ["💡", "📝"], "Practise forming your own sentences."],
  14: ["❓", ["👀", "🕒", "📍"], "Who, what, where, when, why and how."],
  15: ["📚", ["🔤", "🧠"], "Everyday words to build your first vocabulary."],
  16: ["👨‍👩‍👧‍👦", ["🏠", "💞"], "Names for relatives and family members."],
  17: ["👗", ["👕", "👒", "👜"], "Name what people wear, from shirts to bags."],
  18: ["🎨", ["🔴", "🟡", "🔵"], "Learn the colours and use them to describe things."],
  19: ["🍎", ["🥕", "🍇", "🥬"], "Fruit and vegetables you'll meet at a market."],
  20: ["🥩", ["🐟", "🍗"], "Words for meat, fish and seafood."],
  21: ["🍵", ["🥤", "🍲", "🍚"], "Drinks and the dishes on a Korean table."],
  22: ["🏠", ["🛋️", "🛏️", "🚪"], "Rooms, furniture and things around the house."],
  23: ["🧑‍🤝‍🧑", ["👩", "👨", "🧒"], "Words for people, from friends to neighbours."],
  24: ["🏫", ["🎒", "📏", "✏️"], "Classroom objects, subjects and school life."],
  25: ["⚽", ["🏀", "🏸", "🥋"], "Sports and the verbs that go with them."],
  26: ["🚌", ["🚇", "🚲", "🚕"], "Buses, trains, taxis and other ways to get around."],
  27: ["🏙️", ["🏪", "🏥", "🏦"], "Shops, stations and other places in town."],
  28: ["🐶", ["🐱", "🐰", "🐯"], "Pets, farm animals and wild animals."],
  29: ["📗", ["✅", "🔤"], "The first set of essential grammar patterns."],
  30: ["🌟", ["😊", "📏", "🌈"], "Describe things with Korean adjectives."],
  31: ["⏪", ["🏃", "📖"], "Verb forms and how to talk about the past."],
  32: ["🔗", ["는", "가", "를"], "The small markers that show a word's role."],
  33: ["⛓️", ["에서", "으로", "까지"], "Particles for place, direction and more."],
  34: ["💪", ["✔️", "🚫"], "Say what you can and cannot do."],
  35: ["💬", ["🗣️", "👥"], "Short conversations for your first weeks."],
  36: ["🤝", ["👋", "🙂"], "Introduce yourself and greet new people."],
  37: ["🪪", ["🏷️", "🙂"], "Share your name, age and where you're from."],
  38: ["🤗", ["👋", "🕒"], "Greet people you've met before."],
  39: ["📇", ["📞", "🎂"], "Talk about your job, home and contact details."],
  40: ["🧾", ["💼", "🏙️"], "Add more detail about who you are."],
  41: ["👍", ["👎", "❤️"], "Say what you like and don't like."],
  42: ["👪", ["💬", "❤️"], "Describe your family to someone new."],
  43: ["🧑‍🦰", ["👓", "💇"], "Describe how people look."],
  44: ["🎡", ["🛍️", "🎬", "🌳"], "Chat about what you do on weekends."],
  45: ["🧠", ["📚", "🔤"], "A second set of useful words to learn."],
  46: ["🖐️", ["👁️", "👂", "🦵"], "Name the parts of the body."],
  47: ["🩺", ["💊", "🏥", "🤒"], "Say how you feel and talk about health."],
  48: ["🌻", ["🐛", "🌳", "🦋"], "Plants, insects and life in the garden."],
  49: ["⛅", ["🏔️", "🌊", "🌧️"], "Weather, landscapes and natural features."],
  50: ["🚗", ["🛣️", "🚦", "⛽"], "Cars, roads and driving vocabulary."],
  51: ["💼", ["🖥️", "📎", "🏢"], "Offices, jobs and everyday work talk."],
  52: ["🍳", ["🧺", "🏡", "👨‍👩‍👧"], "Home routines and family life."],
  53: ["📺", ["🎬", "🎤", "🍿"], "Shows, films and ways to relax."],
  54: ["🎩", ["🙇", "📜"], "Choose between casual and polite speech."],
  55: ["🏛️", ["👔", "🪜"], "How age and rank shape the way you speak."],
  56: ["🙇", ["🙏", "✨"], "Respectful forms for people you honour."],
  57: ["🧑‍💼", ["🙇", "💬"], "Honorifics in real situations."],
  58: ["✈️", ["🧳", "🗺️", "🛂"], "Key phrases for getting around Korea."],
  59: ["🚇", ["🎫", "🚌", "🚕"], "Ask about routes, tickets and stops."],
  60: ["🏨", ["🛎️", "🔑", "🛏️"], "Check in, ask for a room and solve problems."],
  61: ["🛍️", ["💳", "🏬", "🏷️"], "Ask prices, compare items and pay."],
  62: ["🍜", ["🥘", "🥢", "🍽️"], "Order food and ask for the bill."],
  63: ["🏯", ["📸", "🗺️", "⛩️"], "Ask about sights, tickets and directions."],
  64: ["🚆", ["🎫", "🚉", "🧭"], "Buy tickets and find the right platform."],
  65: ["📙", ["✅", "🔤"], "The next set of essential grammar patterns."],
  66: ["⏳", ["⏪", "⏩"], "Past, present and future verb forms."],
  67: ["🔗", ["그리고", "그래서"], "Join ideas with particles and connecting words."],
  68: ["🕐", ["📅", "⌛"], "Say when things happen."],
  69: ["📝", ["🌠", "🧭"], "Say what you must do, wish for or have done."],
  70: ["🎯", ["🧭", "➡️"], "Say what you plan to do and why."],
  71: ["🙏", ["💬", "🤝"], "Ask politely and make suggestions."],
  72: ["🗣️", ["💬", "📈"], "Longer conversations for growing speakers."],
  73: ["🌦️", ["☀️", "🌧️", "❄️"], "Talk about rain, sun, snow and seasons."],
  74: ["🌅", ["🌙", "🪥", "⏰"], "Describe your daily routine."],
  76: ["🎸", ["📚", "🎮", "🧶"], "Talk about what you enjoy in your free time."],
  77: ["😄", ["🧠", "💛"], "Describe your own and others' personalities."],
  78: ["🥰", ["😠", "😢", "😴"], "Say how you feel."],
  79: ["🏊", ["🎹", "🍳", "💪"], "Say what you can do and how well."],
  80: ["🌠", ["💭", "🙌"], "Share your hopes and what you want."],
  81: ["🏖️", ["🎉", "🚲"], "Describe what you did or will do at the weekend."],
  82: ["📅", ["🤝", "⏰", "📍"], "Suggest times, places and plans with friends."]
};

/* Chapters keep their three-part structure; each part is split into topic groups by class number. */
/* Chapters and groups follow the class numbers, so the page reads 1, 2, 3 ... 82 from top to bottom. */
const parts = [
  {
    n: "I", name: "Letters & sounds",
    text: "Start here: how letters sound and join into blocks.",
    photo: "Hunminjeongum.jpg",
    groups: [{ name: "Letters and sounds", r: [[1, 4]] }]
  },
  {
    n: "II", name: "Grammar & phrases",
    text: "Grammar, basic phrases, numbers, time and pronouns, then your first sentence patterns.",
    photo: "Q12601204 Seoul Library A01.jpg",
    groups: [
      { name: "Grammar, phrases and numbers", r: [[5, 7]] },
      { name: "Time, pronouns and sentences", r: [[8, 10]] },
      { name: "Sentence patterns", r: [[11, 14]] }
    ]
  },
  {
    n: "III", name: "Daily sentences",
    text: "Vocabulary, essential grammar, conversation, polite speech and travel, in class order.",
    photo: "Namdaemun Market Alley.jpg",
    groups: [
      { name: "Vocabulary builder", r: [[15, 28]] },
      { name: "Essential grammar, level 1", r: [[29, 34]] },
      { name: "Conversation for beginners", r: [[35, 45]] },
      { name: "Everyday life", r: [[46, 53]] },
      { name: "Formality and honorifics", r: [[54, 57]] },
      { name: "Travel Korean", r: [[58, 64]] },
      { name: "Essential grammar, level 2", r: [[65, 71]] },
      { name: "Pre-intermediate conversation", r: [[72, 82]] }
    ]
  }
];

const inRanges = (n, rs) => rs.some(([a, b]) => n >= a && n <= b);
parts.forEach(p => p.groups.forEach(g => (g.items = [])));
lessons.forEach(l => {
  let g = null;
  parts.some(p => (g = p.groups.find(x => inRanges(l.cls, x.r))));
  if (!g) {
    // A class outside every range still shows up, at the end of chapter III
    const last = parts[2];
    g = last.groups.find(x => x.name === "More lessons") || (last.groups.push({ name: "More lessons", r: [], items: [] }), last.groups.at(-1));
  }
  g.items.push(l);
});
parts.forEach(p => (p.items = p.groups.flatMap(g => g.items)));

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

function card(l) {
  const a = ART[l.cls] || ["📖", ["✦"], "Open this lesson."];
  const label = esc(l.label);
  const search = esc(`unit ${l.unit} class ${l.cls} ${l.label} ${a[2]}`.toLowerCase());
  return `<li><a class="course" href="${encodeURI(l.pdf)}" target="_blank" rel="noopener" data-id="${esc(l.id)}" data-name="${esc(l.name)}" data-search="${search}" style="--h:${(l.cls * 47) % 360}">
    <span class="art" role="img" aria-label="Illustration for ${label}">
      <span class="glyph" aria-hidden="true">${a[0]}</span>${a[1].map((e, i) => `<span class="bit b${i + 1}" aria-hidden="true">${e}</span>`).join("")}
    </span>
    <div class="cbody">
      <span class="num">Class ${l.cls}</span>
      <h4><span class="u">Unit ${l.unit}:</span> ${label}</h4>
      <p class="desc">${esc(a[2])}</p>
      <span class="go">Open class</span>
    </div>
  </a></li>`;
}

$("#chapterList").innerHTML = parts
  .map(
    p => `<div class="part">
      <div class="chapter reveal">
        <figure><img src="${url(p.photo, 960)}" alt="" loading="lazy"><figcaption>Part ${p.n}</figcaption></figure>
        <div>
          <div class="chap">Chapter ${p.n}</div>
          <h3>${p.name}</h3>
          <p>${p.text}</p>
          <p class="count">${p.items.length} classes</p>
        </div>
      </div>
      ${p.groups
        .filter(g => g.items.length)
        .map(g => `<div class="group"><h4 class="gname">${g.name} <small>${g.items.length}</small></h4><ul class="courses">${g.items.map(card).join("")}</ul></div>`)
        .join("")}
    </div>`
  )
  .join("");

$("#lessonCount").textContent = lessons.length;

/* Find a class by title, topic or number */
const find = $("#find");
const none = $("#noMatch");
find.oninput = () => {
  const q = find.value.trim().toLowerCase();
  let shown = 0;
  document.querySelectorAll(".course").forEach(a => {
    const ok = !q || a.dataset.search.includes(q);
    a.parentElement.hidden = !ok;
    if (ok) shown++;
  });
  document.querySelectorAll(".group").forEach(g => (g.hidden = !g.querySelector(".courses > li:not([hidden])")));
  document.querySelectorAll(".part").forEach(p => (p.hidden = !p.querySelector(".courses > li:not([hidden])")));
  none.hidden = shown > 0;
  none.textContent = `No class matches “${find.value.trim()}”. Try a topic such as family or restaurant, or a class number.`;
};

/* Subtle 3D tilt on cards (pointer devices only) */
if (matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches) {
  const list = $("#chapterList");
  let raf;
  const reset = c => ["--rx", "--ry", "--px", "--py", "--mx", "--my"].forEach(v => c.style.removeProperty(v));
  list.addEventListener("pointermove", e => {
    const c = e.target.closest(".course");
    if (!c) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const r = c.getBoundingClientRect();
      const x = (clientX - r.left) / r.width;
      const y = (clientY - r.top) / r.height;
      c.style.setProperty("--ry", ((x - 0.5) * 14).toFixed(2) + "deg");
      c.style.setProperty("--rx", ((0.5 - y) * 12).toFixed(2) + "deg");
      c.style.setProperty("--px", (x - 0.5).toFixed(3));
      c.style.setProperty("--py", (y - 0.5).toFixed(3));
      c.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
      c.style.setProperty("--my", (y * 100).toFixed(1) + "%");
    });
  });
  list.addEventListener("pointerout", e => {
    const c = e.target.closest(".course");
    if (c && !c.contains(e.relatedTarget)) reset(c);
  });
}

/* Progress: shares "rdDone" with the app */
function progress() {
  let done = [];
  try {
    done = JSON.parse(localStorage.getItem("rdDone")) || [];
  } catch {}
  const n = lessons.filter(l => done.includes(l.id)).length;
  const p = lessons.length ? Math.round((n / lessons.length) * 100) : 0;
  $("#donut").style.setProperty("--p", p + "%");
  $("#pct").textContent = p + "%";
  $("#progress").textContent = `${n} of ${lessons.length} lessons marked as read in this browser.`;
  document.querySelectorAll("[data-id]").forEach(a => a.classList.toggle("read", done.includes(a.dataset.id)));
  const next = lessons.find(l => !done.includes(l.id));
  if (next) {
    $("#next").href = encodeURI(next.pdf);
    $("#next").textContent = `Read lesson ${next.cls}`;
  }
}
progress();
addEventListener("storage", progress);

function bars(el, note, data, max) {
  $(el).innerHTML = data
    .map((d, i) => `<button data-i="${i}">${d[0]}: <b>${d[1]}</b><i data-w="${max ? (d[1] / max) * 100 : 0}"></i></button>`)
    .join("");
  $(el).onclick = e => {
    const b = e.target.closest("button");
    if (b) $(note).textContent = data[b.dataset.i][2];
  };
}

const partData = parts.map(p => [
  p.name,
  p.items.length,
  p.groups.filter(g => g.items.length).map(g => `${g.name} (${g.items.length})`).join(", ")
]);
bars("#partBars", "#partNote", partData, Math.max(...partData.map(d => d[1])));

bars(
  "#jamo",
  "#jamoNote",
  [
    ["Basic consonants", 14, "ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅅ ㅇ ㅈ ㅊ ㅋ ㅌ ㅍ ㅎ"],
    ["Tense consonants", 5, "ㄲ ㄸ ㅃ ㅆ ㅉ"],
    ["Basic vowels", 10, "ㅏ ㅑ ㅓ ㅕ ㅗ ㅛ ㅜ ㅠ ㅡ ㅣ"],
    ["Compound vowels", 11, "ㅐ ㅒ ㅔ ㅖ ㅘ ㅙ ㅚ ㅝ ㅞ ㅟ ㅢ"]
  ],
  14
);

/* Syllable builder (Unicode composition) */
const C = [..."ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"];
const V = [..."ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ"];
const F = ["none", ..."ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ"];

[
  ["#c", C],
  ["#v", V],
  ["#f", F]
].forEach(([s, a]) => ($(s).innerHTML = a.map((x, i) => `<option value="${i}">${x}</option>`).join("")));

let turn = -28;
function build(spin) {
  const s = String.fromCharCode(0xac00 + (+$("#c").value * 21 + +$("#v").value) * 28 + +$("#f").value);
  document.querySelectorAll("#cube span").forEach(x => (x.textContent = s));
  if (spin) $("#cube").style.transform = `rotateX(-18deg) rotateY(${(turn += 90)}deg)`;
}
$("#c").value = 18;
$("#f").value = 4;
build();
["#c", "#v", "#f"].forEach(s => ($(s).onchange = () => build(true)));

/* 3D Book Interaction */
const book = $("#book");
const openBtn = $("#openBtn");
let timer;

function openBook() {
  clearTimeout(timer);
  if (book.classList.contains("open")) {
    $("#intro").scrollIntoView();
    return;
  }
  book.classList.add("open");
  openBtn.textContent = "Turn to the preface";
  timer = setTimeout(() => {
    if (scrollY < 100) $("#intro").scrollIntoView();
  }, 2200);
}

book.onclick = openBtn.onclick = openBook;

if (matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches) {
  $(".hero").onpointermove = e => {
    if (book.classList.contains("open")) return;
    book.style.setProperty("--ry", -26 + (e.clientX / innerWidth - 0.5) * 24 + "deg");
    book.style.setProperty("--rx", 4 - (e.clientY / innerHeight - 0.5) * 12 + "deg");
  };
}

book.addEventListener("click", () => {
  book.style.removeProperty("--ry");
  book.style.removeProperty("--rx");
});
openBtn.addEventListener("click", () => {
  book.style.removeProperty("--ry");
  book.style.removeProperty("--rx");
});

new IntersectionObserver(([e]) => {
  if (e.intersectionRatio === 0) {
    clearTimeout(timer);
    book.classList.remove("open");
    openBtn.textContent = "Open the book";
  }
}).observe($(".hero"));


/* Menu + scroll effects */
$("#burger").onclick = () => $("#burger").setAttribute("aria-expanded", $("#menu").classList.toggle("show"));
$("#menu").onclick = () => {
  $("#menu").classList.remove("show");
  $("#burger").setAttribute("aria-expanded", false);
};

const io = new IntersectionObserver(
  es =>
    es.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.1 }
);
document.querySelectorAll(".reveal").forEach(x => io.observe(x));

new IntersectionObserver(([e], o) => {
  if (e.isIntersecting) {
    document.querySelectorAll("[data-w]").forEach(i => (i.style.width = i.dataset.w + "%"));
    o.disconnect();
  }
}).observe($("#data"));
/* Highlight the current section in the menu */
const links = [...document.querySelectorAll('#menu a[href^="#"]')];
const spy = new IntersectionObserver(
  es =>
    es.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle("on", a.hash === "#" + e.target.id));
    }),
  { rootMargin: "-40% 0px -55% 0px" }
);
["cover", "intro", "chapters", "gallery", "data", "build"].forEach(id => spy.observe($("#" + id)));

/* Back to top */
const up = $("#up");
up.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
addEventListener("scroll", () => up.classList.toggle("show", scrollY > 600), { passive: true });

/* Hide the nav bar when scrolling down, show it when scrolling up */
const topBar = $(".top");
let previousY = scrollY;
addEventListener("scroll", () => {
  const y = Math.max(scrollY, 0);
  if (Math.abs(y - previousY) < 6) return;
  const menuOpen = $("#menu").classList.contains("show");
  topBar.classList.toggle("hide", y > previousY && y > 100 && !menuOpen);
  previousY = y;
}, { passive: true });

/* In-page PDF reader: opens a lesson without the browser's file-name toolbar */
const viewer = $("#viewer");
const frame = $("#vFrame");
let opener = null;

function openViewer(l, from) {
  opener = from || null;
  $("#vTitle").textContent = `Unit ${l.unit}: ${l.label}`;
  $("#vNew").href = encodeURI(l.pdf);
  frame.src = encodeURI(l.pdf) + "#toolbar=0&navpanes=0&view=FitH";
  viewer.classList.remove("slim");
  viewer.hidden = false;
  document.body.classList.add("reading");
  $("#vClose").focus();
}

function closeViewer() {
  viewer.hidden = true;
  frame.removeAttribute("src");
  document.body.classList.remove("reading");
  if (opener) opener.focus();
}

document.addEventListener("click", e => {
  const a = e.target.closest("a.course, #next");
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
  const l = lessons.find(x => encodeURI(x.pdf) === a.getAttribute("href"));
  if (!l) return;
  e.preventDefault();
  openViewer(l, a);
});

$("#vClose").onclick = $("#vClose2").onclick = closeViewer;
$("#vHide").onclick = () => { viewer.classList.add("slim"); $("#vShow").focus(); };
$("#vShow").onclick = () => { viewer.classList.remove("slim"); $("#vHide").focus(); };
addEventListener("keydown", e => { if (e.key === "Escape" && !viewer.hidden) closeViewer(); });