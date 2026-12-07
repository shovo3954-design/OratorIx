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

/* Lessons: uses `reads` from js/data.js, with a fallback */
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

const lessons = (typeof reads !== "undefined" ? reads : fallback)
  .filter(r => r.sec === "Korean")
  .sort((a, b) => a.cls - b.cls);

const parts = [
  { n: "I", name: "Letters & sounds", ids: [1, 2, 3, 4], text: "Start here: how letters sound and join into blocks.", photo: "Hunminjeongum.jpg" },
  { n: "II", name: "Grammar & phrases", ids: [5, 6, 7], text: "Grammar, basic phrases and numbers.", photo: "Q12601204 Seoul Library A01.jpg" },
  { n: "III", name: "Daily sentences", ids: [8, 9, 10], text: "Time and dates, pronouns and sentence structure.", photo: "Namdaemun Market Alley.jpg" }
];

parts.forEach(p => (p.items = lessons.filter(l => p.ids.includes(l.cls))));

$("#chapterList").innerHTML = parts
  .map(
    p => `<div class="chapter reveal">
      <figure><img src="${url(p.photo, 960)}" alt="" loading="lazy"><figcaption>Part ${p.n}</figcaption></figure>
      <div>
        <div class="chap">Chapter ${p.n}</div>
        <h3>${p.name}</h3>
        <p>${p.text}</p>
        <ul class="lessons">${p.items
          .map(l => `<li><a href="${encodeURI(l.pdf)}" target="_blank" data-id="${l.id}"><span>${l.cls}</span>${l.title}</a></li>`)
          .join("")}</ul>
      </div>
    </div>`
  )
  .join("");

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

bars(
  "#partBars",
  "#partNote",
  parts.map(p => [p.name, p.items.length, p.items.map(l => l.title).join(", ")]),
  4
);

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