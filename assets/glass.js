/* Glass that bends what is behind it. Adapted from the liqUI9 glass engine, MIT License, (c) 2026 KSP:
   Permission is hereby granted, free of charge, to any person obtaining a copy of this software to deal in it without
   restriction, provided this notice is included in all copies. Provided "as is", without warranty of any kind.
   Chrome and Edge bend the picture; Safari and Firefox get a frosted version with the same rim and light. */
window.GLASS = (function () {
  const NS = "http://www.w3.org/2000/svg", maps = new Map();
  const bends = CSS.supports("backdrop-filter", "url(#a)") && /Chrome\/|Edg\//.test(navigator.userAgent);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let uid = 0;
  /* how far each point is pushed: nothing in the middle, more and more toward the rounded edge */
  function lensMap(W, H, r, zoom) {
    const key = [W, H, r].join(); if (maps.has(key)) return maps.get(key);
    const cv = document.createElement("canvas"), hw = W / 2, hh = H / 2, edge = Math.min(W, H) * .5;
    cv.width = W; cv.height = H;
    const ctx = cv.getContext("2d"), img = ctx.createImageData(W, H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const px = x + .5 - hw, py = y + .5 - hh, qx = Math.abs(px) - (hw - r), qy = Math.abs(py) - (hh - r);
      const ox = Math.max(qx, 0), oy = Math.max(qy, 0), ol = Math.hypot(ox, oy), d = ol + Math.min(Math.max(qx, qy), 0) - r;
      let nx = 0, ny = 0;
      if (qx > 0 && qy > 0) { nx = ox / (ol || 1); ny = oy / (ol || 1); } else if (qx > qy) nx = 1; else ny = 1;
      nx *= Math.sign(px) || 1; ny *= Math.sign(py) || 1;
      const k = Math.max(0, Math.min(1, -d / edge)), m = 1 - Math.sqrt(Math.max(0, 1 - (1 - k) * (1 - k))), i = (y * W + x) * 4;
      const cap = v => 128 + Math.max(-1, Math.min(1, v)) * 127;
      img.data[i] = cap(-nx * m - px / hw * zoom * hh / hw); img.data[i + 1] = cap(-ny * m - py / hh * zoom); img.data[i + 2] = 128; img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    if (maps.size > 40) maps.delete(maps.keys().next().value);
    maps.set(key, cv.toDataURL()); return maps.get(key);
  }
  const make = (tag, attrs) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); return n; };
  function lens(id, W, H, r) {
    const svg = make("svg", { width: 0, height: 0, "aria-hidden": "true", class: "lg-defs" });
    const f = make("filter", { id, x: 0, y: 0, width: W, height: H, filterUnits: "userSpaceOnUse", primitiveUnits: "userSpaceOnUse", "color-interpolation-filters": "sRGB" });
    const add = (tag, attrs) => f.append(make(tag, attrs)), S = Math.min(40, Math.min(W, H) * .5);
    add("feImage", { href: lensMap(W, H, r, .1), x: 0, y: 0, width: W, height: H, preserveAspectRatio: "none", result: "m0" });
    add("feGaussianBlur", { in: "m0", stdDeviation: 1.4, result: "m" });
    add("feGaussianBlur", { in: "SourceGraphic", stdDeviation: 3, result: "s" });
    [1, 1.06, 1.12].forEach((mul, c) => {       /* red, green and blue bend slightly differently, as in real glass */
      add("feDisplacementMap", { in: "s", in2: "m", scale: S * mul, xChannelSelector: "R", yChannelSelector: "G", result: "d" + c });
      add("feColorMatrix", { in: "d" + c, type: "matrix", values: [0, 1, 2].map(k => [0, 1, 2].map(j => +(j === k && k === c)).join(" ") + " 0 0").join(" ") + " 0 0 0 1 0", result: "c" + c });
    });
    add("feComposite", { in: "c0", in2: "c1", operator: "arithmetic", k2: 1, k3: 1, result: "rg" });
    add("feComposite", { in: "rg", in2: "c2", operator: "arithmetic", k2: 1, k3: 1, result: "rgb" });
    add("feColorMatrix", { in: "rgb", type: "saturate", values: 1.6 });
    svg.append(f); return svg;
  }
  function glass(node) {
    const id = "lg" + uid++, layer = {};
    node.classList.add("lg"); if (!bends) node.classList.add("lg-plain");
    node.prepend(...["back", "tint", "sheen", "rim"].map(k => { const s = document.createElement("span"); s.className = "lg-layer lg-" + k; s.setAttribute("aria-hidden", "true"); return layer[k] = s; }));
    if (!bends) return node;
    let defs, size = "";
    new ResizeObserver(() => {
      const W = Math.round(node.offsetWidth / 2) * 2, H = Math.round(node.offsetHeight / 2) * 2, r = Math.min(parseFloat(getComputedStyle(node).borderTopLeftRadius) || 0, W / 2, H / 2);
      if (W < 8 || H < 8 || size === W + "," + H) return;
      size = W + "," + H;
      const next = lens(id, W, H, r); if (defs) defs.replaceWith(next); else node.prepend(next); defs = next;
      layer.back.style.backdropFilter = "url(#" + id + ") brightness(1.06)";
    }).observe(node);
    return node;
  }
  /* moves a value the way a small weight on a spring would */
  function spring(onFrame, done) {
    if (calm.matches || document.hidden) { onFrame(1, 0); return () => {}; }
    const w = 2 * Math.PI / .42, c = 2 * .82 * w; let x = 0, v = 0, last = performance.now(), id;
    const step = now => {
      let dt = Math.min(.05, (now - last) / 1000); last = now;
      while (dt > 0) { const s = Math.min(dt, 1 / 240); v += (-w * w * (x - 1) - c * v) * s; x += v * s; dt -= s; }
      if (Math.abs(x - 1) < .002 && Math.abs(v) < .02) return onFrame(1, 0);
      onFrame(x, v); id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step); return () => cancelAnimationFrame(id);
  }
  /* the drop of glass that marks the chosen item and glides to the next one, stretching as it goes */
  function bead(box, pick) {
    let b = box.querySelector(":scope > .bead"), stop = box.stopBead;
    const spot = () => { const t = box.querySelector(pick); return t && t.offsetWidth ? [t.offsetLeft, t.offsetTop, t.offsetWidth, t.offsetHeight] : null; };
    const put = (p, sx, sy) => { b.style.width = p[2] + "px"; b.style.height = p[3] + "px"; b.style.transform = "translate(" + p[0] + "px," + p[1] + "px) scale(" + sx + "," + sy + ")"; box.beadAt = p; };
    const settle = () => { if (box.stopBead) box.stopBead(); const p = spot(); b.hidden = !p; if (p) put(p, 1, 1); else box.beadAt = null; };
    if (!b) { b = document.createElement("span"); b.className = "bead"; b.setAttribute("aria-hidden", "true"); box.prepend(b); new ResizeObserver(settle).observe(box); return settle(); }
    const from = box.beadAt, to = spot();
    if (!from || !to) return settle();
    if (stop) stop();
    b.hidden = false;
    const far = Math.min(1, Math.hypot(to[0] - from[0], to[1] - from[1]) / 220), tall = Math.abs(to[1] - from[1]) > Math.abs(to[0] - from[0]);
    box.stopBead = spring((t, v) => { const s = Math.min(.3, Math.abs(v) * .035 * far); put(from.map((a, i) => a + (to[i] - a) * t), tall ? 1 - s * .3 : 1 + s, tall ? 1 + s : 1 - s * .35); });
  }
  return { glass, bead };
})();
