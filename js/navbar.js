// ===== 3D NAVBAR: icons, sliding highlight, tilt, scroll effect =====
(() => {
  const top = document.querySelector(".top");
  const nav = top && top.querySelector("nav");
  if (!nav) return;
  const items = [...nav.querySelectorAll(":scope > .tab, .ddbtn")];

  // [label starts with, colour, icon path]
  const styles = [
    ["home", "#4de8ff", "M3 11l9-8 9 8M5 10v10h14V10"],
    ["learn", "#8fa2ff", "M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5"],
    ["verb", "#c996ff", "M13 2L4 14h7l-1 8 9-12h-7z"],
    ["read", "#ff8fcb", "M12 6C9 4 5 4 3 5v14c2-1 6-1 9 1 3-2 7-2 9-1V5c-2-1-6-1-9 1zv14"],
    ["practi", "#ffd86b", "M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.2-5.6-3.1-5.6 3.1 1.2-6.2L3 9.6l6.3-.8z"]
  ];

  items.forEach(item => {
    const text = [...item.childNodes].find(n => n.nodeType === 3 && n.textContent.trim());
    if (!text) return;
    const label = text.textContent.trim();
    const [, colour, path] = styles.find(s => label.toLowerCase().startsWith(s[0])) || [null, "#9fe8ff"];
    item.style.setProperty("--c", colour);
    const span = document.createElement("span");
    span.className = "lbl";
    span.textContent = label;
    text.replaceWith(span);
    if (path) span.insertAdjacentHTML("beforebegin",
      `<svg class="ni" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`);
  });

  const glider = document.createElement("span");
  glider.className = "glider";
  glider.setAttribute("aria-hidden", "true");
  nav.prepend(glider);

  function move() {
    // A view chosen from the dropdown highlights the dropdown button
    const active = items.find(i => i.classList.contains("on")) ||
      items.find(i => i.closest(".dd")?.querySelector(".ddmenu .on"));
    if (!active) { glider.style.opacity = 0; return; }
    let x = 0, y = 0;
    for (let el = active; el && el !== nav; el = el.offsetParent) { x += el.offsetLeft; y += el.offsetTop; }
    Object.assign(glider.style, { opacity: 1, translate: `${x}px ${y}px`,
      width: active.offsetWidth + "px", height: active.offsetHeight + "px" });
  }
  new MutationObserver(move).observe(nav, { subtree: true, attributes: true, attributeFilter: ["class"] });
  new ResizeObserver(move).observe(nav);
  document.fonts.ready.then(move);
  move();

  if (matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
    items.forEach(item => {
      item.addEventListener("pointermove", e => {
        const r = item.getBoundingClientRect();
        item.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 18 + "deg");
        item.style.setProperty("--rx", (.5 - (e.clientY - r.top) / r.height) * 18 + "deg");
      });
      item.addEventListener("pointerleave", () => {
        item.style.removeProperty("--rx");
        item.style.removeProperty("--ry");
      });
    });
  }

  const onScroll = () => top.classList.toggle("scrolled", scrollY > 10);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

/* Learn dropdown (Words + Verbs). Works like the Practise dropdown.
   Only handles #learn-dd-btn / #learn-dd-menu; your app.js and navbar.js are not touched. */
(() => {
  const btn  = document.getElementById('learn-dd-btn');
  const menu = document.getElementById('learn-dd-menu');
  if (!btn || !menu) return;

  const set = (open) => {
    menu.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
  };

  btn.addEventListener('click', () => {
    const open = menu.hidden;
    set(open);
    if (open) {                                   // close Practise if it is open
      const pm = document.getElementById('dd-menu');
      const pb = document.getElementById('dd-btn');
      if (pm && !pm.hidden) { pm.hidden = true; if (pb) pb.setAttribute('aria-expanded', 'false'); }
    }
  });

  // choosing Words or Verbs closes the menu (app.js still opens the page)
  menu.addEventListener('click', () => set(false));

  // click outside or press Escape closes it
  document.addEventListener('click', (e) => {
    if (!menu.hidden && !e.target.closest('#learn-dd-menu, #learn-dd-btn')) set(false);
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });

  // opening Practise closes Learn
  const pb = document.getElementById('dd-btn');
  if (pb) pb.addEventListener('click', () => set(false));
})();