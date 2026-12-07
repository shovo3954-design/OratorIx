// ===== 3D SEARCH RESULT CARD =====
(() => {
function start() {
  console.log("card3d: loaded");
  const style = document.createElement("style");
  style.textContent = `
  .c3d{border:2px solid transparent!important;border-radius:28px!important;
    background:
      radial-gradient(420px circle at var(--mx,30%) var(--my,0%),rgba(255,255,255,.13),transparent 60%) padding-box,
      linear-gradient(160deg,#252d5c,#131833 55%,#2b163c) padding-box,
      linear-gradient(130deg,#4de8ff,#7c5cff 35%,#ff5fb7 70%,#ffd86b) border-box!important;
    box-shadow:inset 0 2px 0 rgba(255,255,255,.18),
      0 5px 0 #4a36a8,0 10px 0 #33247a,0 15px 0 #21184f,
      0 38px 60px rgba(0,0,0,.65),0 0 44px rgba(124,92,255,.4)!important;
    transform-style:preserve-3d;transition:transform .18s ease-out;animation:c3din .5s cubic-bezier(.2,.9,.3,1.25)}
  .c3d-title{transform:translateZ(34px);text-shadow:0 2px 0 #4a36a8,0 6px 10px rgba(0,0,0,.5)}
  .c3d-chip{transform:translateZ(18px);color:#fff!important;border-color:transparent!important;
    background:linear-gradient(135deg,#4f6bff,#9b3fe0)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 4px 0 #2d1f6b}
  .c3d-quote{transform:translateZ(14px);padding:12px 16px!important;border-left:5px solid #ff7fc4!important;border-radius:14px;
    background:linear-gradient(100deg,rgba(124,92,255,.28),rgba(255,95,183,.1));box-shadow:0 8px 18px rgba(0,0,0,.35)}
  .c3d button{color:#fff!important;border:0!important;transform:translateZ(24px);
    background:linear-gradient(135deg,#3b6cf0,#7c3aed)!important;
    box-shadow:inset 0 2px 0 rgba(255,255,255,.3),0 6px 0 #31207a,0 12px 18px rgba(0,0,0,.4)!important;
    transition:translate .15s,box-shadow .15s,filter .15s}
  .c3d button:hover{translate:0 -3px;filter:brightness(1.15)}
  .c3d button:active{translate:0 4px;box-shadow:0 1px 0 #31207a!important}
  .c3d button.c3d-close{background:linear-gradient(135deg,#ff5f8f,#c2246c)!important;box-shadow:0 5px 0 #7a1746!important}
  @keyframes c3din{from{opacity:0;translate:0 40px;scale:.85}}
  @media(prefers-reduced-motion:reduce){.c3d,.c3d button{animation:none;transition:none}}`;
  document.head.append(style);

  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = matchMedia("(hover: hover)").matches;

  // Find the card: climb from its "Loop" button to the first rounded box
  function findCard(button) {
    for (let el = button.parentElement; el && el !== document.body; el = el.parentElement) {
      if (el.tagName === "DIALOG" || parseFloat(getComputedStyle(el).borderTopLeftRadius) >= 12) return el;
    }
    return null;
  }

  function tilt(card) {
    const base = getComputedStyle(card).transform;
    const keep = base === "none" ? "" : base + " ";
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.transform = `${keep}perspective(1000px) rotateX(${(.5 - y) * 9}deg) rotateY(${(x - .5) * 11}deg)`;
      card.style.setProperty("--mx", x * 100 + "%");
      card.style.setProperty("--my", y * 100 + "%");
    });
    card.addEventListener("pointerleave", () => card.style.transform = "");
  }

  function decorate(card) {
    if (!card.classList.contains("c3d")) {
      card.classList.add("c3d");
      console.log("card3d: applied to", card);
      if (canHover && !calm) tilt(card);
    }
    const title = card.querySelector("h1, h2, h3");
    title?.classList.add("c3d-title");
    card.querySelectorAll("*").forEach(el => {
      if (el.tagName === "BUTTON") {
        if (/^[×✕✖x]$/i.test(el.textContent.trim())) el.classList.add("c3d-close");
        return;
      }
      if (el.classList.contains("c3d-chip") || el.classList.contains("c3d-quote")) return;
      const s = getComputedStyle(el);
      if (parseFloat(s.borderLeftWidth) >= 3 && parseFloat(s.borderRightWidth) === 0) el.classList.add("c3d-quote");
      else if (!el.children.length && el !== title && parseFloat(s.borderTopLeftRadius) >= 10 && el.textContent.trim()) el.classList.add("c3d-chip");
    });
  }

  function scan() {
    document.querySelectorAll("button").forEach(b => {
      if (!b.textContent.trim().startsWith("Loop")) return;
      const card = findCard(b);
      if (card) decorate(card);
    });
  }
  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["open", "hidden"] });
  // Also check after every click, in case the card is only re-shown
  document.addEventListener("click", () => setTimeout(scan, 50), true);
  scan();
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
else start();
})();