// ===== 3D HEADINGS: letter reveal, scroll reveal, hover tilt =====
(() => {
  const main = document.querySelector("main");
  if (!main) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.remove("wait");
    e.target.classList.add("in");
    io.unobserve(e.target);
  }));

  // Wrap each letter of an h1 in a span, keeping any tags inside it
  function split(h1) {
    const walker = document.createTreeWalker(h1, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) {
      const n = walker.currentNode;
      if (n.textContent.trim() && !n.parentElement.closest(".ch")) nodes.push(n);
    }
    if (!nodes.length) return;
    h1.setAttribute("aria-label", h1.textContent.replace(/\s+/g, " ").trim());
    let i = h1.querySelectorAll(".ch").length;
    nodes.forEach(node => {
      const frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(part => {
        if (!part.trim()) return frag.append(part);
        const word = document.createElement("span");
        word.className = "wd";
        word.setAttribute("aria-hidden", "true");
        for (const letter of part) {
          const s = document.createElement("span");
          s.className = "ch";
          s.style.setProperty("--i", i++);
          s.textContent = letter;
          word.append(s);
        }
        frag.append(word);
      });
      node.replaceWith(frag);
    });
  }

  const seen = new WeakSet();
  function apply() {
    main.querySelectorAll("h1:not(.plain), h2:not(.plain)").forEach(h => {
      if (h.tagName === "H1") split(h);
      if (seen.has(h)) return;
      seen.add(h);
      if (!calm) { h.classList.add("wait"); io.observe(h); }
    });
  }
  apply();
  // Re-apply when app.js changes a title or adds new headings
  new MutationObserver(apply).observe(main, { childList: true, subtree: true });

  if (!calm && matchMedia("(hover: hover)").matches) {
    main.addEventListener("pointermove", e => {
      const h = e.target.closest("h1:not(.plain)");
      if (!h) return;
      const r = h.getBoundingClientRect();
      h.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 10 + "deg");
      h.style.setProperty("--rx", (.5 - (e.clientY - r.top) / r.height) * 10 + "deg");
    });
    main.addEventListener("pointerout", e => {
      const h = e.target.closest("h1");
      if (!h || h.contains(e.relatedTarget)) return;
      h.style.removeProperty("--rx");
      h.style.removeProperty("--ry");
    });
  }
})();