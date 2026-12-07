// ===== CLOSING BANNER + FOOTER ENHANCEMENTS =====
(() => {
  const footer = document.querySelector("footer");
  if (!footer) return;

  // Find an existing nav item by its label, so buttons use your own navigation
  const navItem = start => [...document.querySelectorAll(".top nav .tab, .top .ddmenu button")]
    .find(b => b.textContent.trim().toLowerCase().startsWith(start));
  const go = start => { navItem(start)?.click(); scrollTo({ top: 0, behavior: "smooth" }); };

  /* 1. Closing banner above the footer */
  const photo = "Traditional hanok houses at golden hour in Bukchon Hanok Village in Seoul.jpg";
  const enc = encodeURIComponent(photo);
  const end = document.createElement("section");
  end.className = "fx-end";
  end.innerHTML = `
    <img class="fx-photo" alt="" loading="lazy" src="https://commons.wikimedia.org/wiki/Special:FilePath/${enc}?width=1600">
    <span class="fx-shape fx-s1"></span><span class="fx-shape fx-s2"></span><span class="fx-shape fx-s3"></span>
    <span class="fx-dot" style="left:24%;top:14%"></span><span class="fx-dot" style="left:74%;top:68%;animation-delay:-2s"></span><span class="fx-dot" style="left:66%;top:11%;animation-delay:-3s"></span>
    <h2 class="plain">Your next word is waiting</h2>
    <p>A few minutes of practice today keeps your learning moving.</p>
    <div class="fx-cta"><button type="button" data-go="flash">Start flashcards</button><button type="button" data-go="read">Open Reading Corner</button></div>
    <a class="fx-credit" target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:${enc}">Photo: Wikimedia Commons</a>`;
  end.querySelector(".fx-photo").onerror = e => { e.target.remove(); end.querySelector(".fx-credit").remove(); };
  end.querySelectorAll("[data-go]").forEach(b => {
    if (!navItem(b.dataset.go)) b.remove();
    else b.onclick = () => go(b.dataset.go);
  });
  footer.before(end);

  // Add the photographer and licence to the credit
  fetch(`https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=extmetadata&titles=File:${enc}`)
    .then(r => r.json()).then(d => {
      const m = Object.values(d.query.pages)[0].imageinfo[0].extmetadata;
      const text = h => new DOMParser().parseFromString(h || "", "text/html").body.textContent.trim();
      const credit = end.querySelector(".fx-credit");
      if (credit) credit.textContent = `Photo: ${text(m.Artist?.value)}, ${text(m.LicenseShortName?.value)}`;
    }).catch(() => {});

  /* 2. Style the existing footer without rebuilding it */
  footer.classList.add("fx");
  const heads = [...footer.querySelectorAll("h2,h3,h4,h5,strong,b")]
    .filter(h => /^(quick links|languages|contact)$/i.test(h.textContent.trim()));
  heads.forEach(h => h.classList.add("fx-head"));
  const grid = heads[0]?.parentElement.parentElement;
  if (grid) {
    grid.classList.add("fx-grid");
    [...grid.children].forEach(c => c.classList.add("fx-col"));
  }

  const colours = ["#ff4d4d", "#4d9fff", "#e0439a"];
  let n = 0;
  footer.querySelectorAll("a, button").forEach(el => {
    if (el.querySelector("svg")) {
      el.classList.add("fx-social");
      el.style.setProperty("--c", colours[n++ % colours.length]);
    } else el.classList.add("fx-link");
  });

  // Add Reading Corner to Quick links if missing
  const quick = heads.find(h => /quick/i.test(h.textContent))?.parentElement;
  const sample = quick && [...quick.querySelectorAll("a, button")].find(a => /^verbs$/i.test(a.textContent.trim()));
  if (sample && navItem("read") && !/reading/i.test(quick.textContent)) {
    const row = sample.closest("li") || sample;
    const copy = row.cloneNode(true);
    const link = copy.matches("a, button") ? copy : copy.querySelector("a, button");
    [link, ...link.attributes].slice(1).forEach(a => { if (a.name.startsWith("data-") || a.name === "id") link.removeAttribute(a.name); });
    link.textContent = "Reading Corner";
    link.addEventListener("click", e => { e.preventDefault(); go("read"); });
    row.after(copy);
  }

  /* 3. Back to top */
  const up = document.createElement("button");
  up.type = "button";
  up.className = "fx-top";
  up.setAttribute("aria-label", "Back to top");
  up.innerHTML = `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>`;
  up.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
  document.body.append(up);
  const onScroll = () => up.classList.toggle("show", scrollY > 500);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();