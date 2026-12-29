/* Tech Nova: menu, theme switch, and the bridge that draws itself */
(function () {
  const $ = (s, el) => (el || document).querySelector(s), $$ = (s, el) => [...(el || document).querySelectorAll(s)];
  const root = document.documentElement, calm = matchMedia("(prefers-reduced-motion: reduce)");
  root.classList.add("js");

  /* ---- menu: clear glass, with a marker that glides to the section you are in or point at ---- */
  const bar = $(".bar"), links = $$("a", bar);
  let here = null;                                   /* the link of the section on screen; none on the first screen */
  const mark = a => { links.forEach(l => l.toggleAttribute("data-on", l === a)); GLASS.bead(bar, "[data-on]"); };
  GLASS.glass(bar);
  links.forEach(a => {
    a.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") mark(a); });
    a.addEventListener("focus", () => { if (a.matches(":focus-visible")) mark(a); });
    a.addEventListener("blur", () => mark(here));
  });
  bar.addEventListener("pointerleave", () => mark(here));
  const spots = [["services", 0], ["people", 0], ["approach", 1], ["why", 2], ["contact", 3]].map(([id, i]) => [document.getElementById(id), links[i]]);
  function where() {
    const line = innerHeight * .45; let now = null;
    for (const [el, a] of spots) if (el.getBoundingClientRect().top <= line) now = a;
    if (now === here) return;
    here = now;
    links.forEach(l => l === now ? l.setAttribute("aria-current", "true") : l.removeAttribute("aria-current"));
    if (!bar.matches(":hover")) mark(now);
  }

  /* ---- the bridge draws itself in four stages as the section passes ---- */
  const drawing = $(".drawing"), steps = $$(".steps li");
  function draw() {
    const b = drawing.getBoundingClientRect(), h = innerHeight;
    let t = calm.matches ? 1 : (h * .92 - b.top) / (h * .62);            /* 0 as it enters, 1 when it is near the top */
    if (scrollY + h >= root.scrollHeight - 4) t = 1;
    t = Math.max(0, Math.min(1, t));
    for (let i = 0; i < 4; i++) drawing.style.setProperty("--p" + (i + 1), Math.max(0, Math.min(1, t * 4 - i)).toFixed(3));
  }
  let queued = false;
  const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; where(); draw(); }); } };
  addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onScroll);
  calm.addEventListener("change", onScroll);
  document.fonts.ready.then(() => { mark(null); where(); draw(); });

  /* ---- Light / Dark / System. Starts in dark and remembers the choice ---- */
  const device = matchMedia("(prefers-color-scheme: dark)"), spot = $(".theme"), KEY = "tn-theme";
  const THEMES = [
    ["light", "Light", "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M5.6 18.4l1.1-1.1M17.3 6.7l1.1-1.1"],
    ["dark", "Dark", "M20 14.5A8.5 8.500 0 1 1 9.5 4 7 7 0 0 0 20 14.5z"],
    ["system", "System", "M4 5h16v11H4zM12 16v4M9 20h6"]
  ];
  const icon = d => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>';
  let choice = "dark"; try { choice = localStorage.getItem(KEY) || "dark"; } catch (e) {}
  spot.innerHTML = '<button type="button" class="theme-open" aria-expanded="false" aria-controls="theme-menu"><span class="now"></span></button>' +
    '<div class="panel" id="theme-menu" role="group" aria-label="Colour theme" hidden>' +
    THEMES.map(([k, n, d]) => '<button type="button" data-k="' + k + '">' + icon(d) + n + "</button>").join("") + "</div>";
  const open = $(".theme-open", spot), menu = $("#theme-menu"), picks = $$("[data-k]", menu);
  GLASS.glass(open);
  function show(on, back) {
    menu.hidden = !on; open.setAttribute("aria-expanded", String(on));
    if (on) $("[aria-pressed=true]", menu).focus(); else if (back) open.focus();
  }
  function paint() {
    const now = THEMES.find(t => t[0] === choice) || THEMES[1], dark = now[0] === "dark" || (now[0] === "system" && device.matches);
    root.dataset.theme = dark ? "dark" : "light";
    $("meta[name=theme-color]").content = dark ? "#101417" : "#e9e5dc";
    $(".now", open).innerHTML = icon(now[2]);
    open.setAttribute("aria-label", "Colour theme: " + now[1]);
    picks.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.k === now[0])));
  }
  open.addEventListener("click", () => show(menu.hidden));
  picks.forEach(b => b.addEventListener("click", () => { choice = b.dataset.k; try { localStorage.setItem(KEY, choice); } catch (e) {} paint(); show(false, true); }));
  device.addEventListener("change", paint);
  document.addEventListener("pointerdown", e => { if (!menu.hidden && !spot.contains(e.target)) show(false); });
  spot.addEventListener("keydown", e => { if (e.key === "Escape" && !menu.hidden) show(false, true); });
  spot.addEventListener("focusout", e => { if (!menu.hidden && e.relatedTarget && !spot.contains(e.relatedTarget)) show(false); });
  paint();
})();
