// ===== 3D SIDEBAR: icons, active item, collapse, tilt =====
(() => {
  const drawer = document.querySelector(".drawer");
  const list = drawer && drawer.querySelector("ul");
  if (!list) return;

  const svg = d => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  // [label starts with, colour, icon]
  const styles = [
    ["home", "#22b8d8", "M3 11l9-8 9 8M5 10v10h14V10"],
    ["learn", "#5b7cff", "M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5"],
    ["verb", "#9d5cff", "M13 2L4 14h7l-1 8 9-12h-7z"],
    ["read", "#ec4899", "M12 6C9 4 5 4 3 5v14c2-1 6-1 9 1 3-2 7-2 9-1V5c-2-1-6-1-9 1zv14"],
    ["flash", "#f97316", "M8 3h12v13H8zM4 8v13h12"],
    ["quiz", "#d99a16", "M9 9a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1.200-1.5 2.400M12 18v.01"],
    ["game", "#10b981", "M6 8h12a4 4 0 0 1 4 4v3a3 3 0 0 1-5.500 1.600L15 15H9l-1.500 1.600A3 3 0 0 1 2 15v-3a4 4 0 0 1 4-4zM7 10v4M5 12h4M17 12h.01"],
    ["speak", "#e0527a", "M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3"]
  ];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = matchMedia("(hover: hover)").matches;
  const navTabs = () => [...document.querySelectorAll(".top nav .tab, .top .ddmenu button")];

  // Add Reading Corner to the list if it is missing
  const readTab = navTabs().find(t => t.textContent.trim().toLowerCase().startsWith("read"));
  if (readTab && ![...list.children].some(li => li.textContent.trim().toLowerCase().startsWith("read"))) {
    const li = document.createElement("li");
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = readTab.textContent.trim();
    b.onclick = () => { readTab.click(); document.querySelector(".dbg")?.click(); };
    li.append(b);
    list.insertBefore(li, list.children[3] || null);
  }

  function decorate() {
    [...list.children].forEach((li, n) => {
      li.style.setProperty("--n", n);
      const item = li.querySelector("a, button") || li;
      if (item.querySelector(".si")) return;
      const label = item.textContent.trim();
      const [, colour, path] = styles.find(s => label.toLowerCase().startsWith(s[0])) || [null, "#7c5cff", "M12 5v14M5 12h14"];
      item.classList.add("sl");
      item.style.setProperty("--c", colour);
      item.title = label;
      item.innerHTML = `<span class="si">${svg(path)}</span><span class="stx"></span>`;
      item.querySelector(".stx").textContent = label;
      item.setAttribute("aria-label", label);
      if (canHover && !calm) {
        item.addEventListener("pointermove", e => {
          const r = item.getBoundingClientRect();
          item.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 12 + "deg");
          item.style.setProperty("--rx", (.5 - (e.clientY - r.top) / r.height) * 14 + "deg");
        });
        item.addEventListener("pointerleave", () => {
          item.style.removeProperty("--rx");
          item.style.removeProperty("--ry");
        });
      }
    });
    drawer.querySelectorAll(".dlang").forEach(d => {
      const name = d.querySelector("b")?.textContent || d.textContent;
      const code = /korean/i.test(name) ? "한" : "EN";
      if (d.dataset.code !== code) d.dataset.code = code;
      d.title = name.trim();
    });
  }

  // Highlight the page you are on
  function markActive() {
    const on = navTabs().find(t => t.classList.contains("on") && !t.classList.contains("ddbtn"));
    const name = on ? on.textContent.trim().toLowerCase() : "";
    list.querySelectorAll(".sl").forEach(i => {
      if (name && i.title.toLowerCase() === name) i.setAttribute("aria-current", "page");
      else i.removeAttribute("aria-current");
    });
  }

  // Collapse to icons, remembered between visits
  const shrink = document.createElement("button");
  shrink.type = "button";
  shrink.className = "shrink";
  shrink.innerHTML = svg("M14 6l-6 6 6 6");
  drawer.prepend(shrink);
  function setCompact(on) {
    drawer.classList.toggle("compact", on);
    shrink.setAttribute("aria-label", on ? "Expand menu" : "Collapse menu");
    shrink.setAttribute("aria-pressed", on);
    try { localStorage.setItem("sideCompact", on ? "1" : "0"); } catch {}
  }
  let saved = false;
  try { saved = localStorage.getItem("sideCompact") === "1"; } catch {}
  setCompact(saved);
  shrink.addEventListener("click", e => {
    e.stopPropagation();
    setCompact(!drawer.classList.contains("compact"));
  });

  decorate();
  markActive();
  new MutationObserver(() => { decorate(); markActive(); }).observe(drawer, { childList: true, subtree: true });
  const header = document.querySelector(".top");
  if (header) new MutationObserver(markActive).observe(header, { subtree: true, attributes: true, attributeFilter: ["class"] });
})();