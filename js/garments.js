/* =========================================================
   Freedom Fashion — garments.js
   Draws clothing as SVG so the site looks complete before real photos
   are added. If a product has an `image`, the photo is used instead.
   ========================================================= */

const GARMENT_PATHS = {
  tee: {
    body: "M78 50 Q100 64 122 50 L152 58 L180 92 L160 108 L148 96 L148 194 Q100 198 52 194 L52 96 L40 108 L20 92 L48 58 Z",
    lines: "M78 50 Q100 66 122 50 M52 186 Q100 190 148 186 M40 104 L48 96 M160 104 L152 96",
  },
  polo: {
    body: "M80 50 Q100 60 120 50 L152 58 L180 92 L160 108 L148 96 L148 194 Q100 198 52 194 L52 96 L40 108 L20 92 L48 58 Z",
    lines: "M80 50 L100 68 L120 50 M80 50 L86 64 L100 68 M120 50 L114 64 L100 68 M100 68 V100 M52 186 Q100 190 148 186",
    dots: [[100, 78], [100, 92]],
  },
  shirt: {
    body: "M82 46 L118 46 L150 56 L166 82 L178 172 L160 175 L148 106 L148 204 Q100 210 52 204 L52 106 L40 175 L22 172 L34 82 L50 56 Z",
    lines: "M82 46 L100 70 L118 46 M82 46 L76 62 L96 74 M118 46 L124 62 L104 74 M100 70 V206 M160 165 L177 163 M23 163 L40 165 M64 92 H84 V108 H64 Z",
    dots: [[100, 86], [100, 112], [100, 138], [100, 164], [100, 190]],
  },
  panjabi: {
    body: "M86 44 L114 44 L148 54 L164 80 L176 178 L158 181 L148 110 L150 262 L120 264 L114 236 L86 236 L80 264 L50 262 L52 110 L42 181 L24 178 L36 80 L52 54 Z",
    lines: "M86 44 Q100 50 114 44 M86 44 L86 52 Q100 58 114 52 L114 44 M100 56 V120 M80 264 L86 236 H114 L120 264 M158 170 L175 168 M25 168 L42 170",
    dots: [[100, 70], [100, 86], [100, 102]],
  },
  sweat: {
    body: "M78 50 Q100 64 122 50 L150 56 L166 82 L176 176 L158 180 L148 106 L148 196 Q100 202 52 196 L52 106 L42 180 L24 176 L34 82 L50 56 Z",
    lines: "M78 50 Q100 68 122 50 M80 54 Q100 70 120 54 M52 184 Q100 190 148 184 M158 168 L175 165 M25 165 L42 168",
  },
  hoodie: {
    body: "M70 52 Q66 26 100 22 Q134 26 130 52 L150 58 L166 84 L176 178 L158 182 L148 108 L148 198 Q100 204 52 198 L52 108 L42 182 L24 178 L34 84 L50 58 Z",
    lines: "M70 52 Q100 76 130 52 M80 50 Q84 34 100 32 Q116 34 120 50 M94 66 V96 M106 66 V96 M66 140 H134 L126 176 H74 Z M52 186 Q100 192 148 186 M158 170 L175 167 M25 167 L42 170",
  },
  jacket: {
    body: "M80 44 L120 44 L152 54 L168 82 L178 176 L160 179 L150 108 L150 208 L50 208 L50 108 L40 179 L22 176 L32 82 L48 54 Z",
    lines: "M80 44 L72 64 L96 58 L100 44 M120 44 L128 64 L104 58 L100 44 M100 58 V208 M60 92 H88 V114 H60 Z M112 92 H140 V114 H112 Z M50 196 H150 M160 168 L177 166 M23 166 L40 168",
    dots: [[74, 96], [126, 96]],
  },
  coat: {
    body: "M82 42 L118 42 L152 52 L168 80 L180 196 L162 199 L152 112 L156 280 L44 280 L48 112 L38 199 L20 196 L32 80 L48 52 Z",
    lines: "M82 42 L94 120 L100 104 M118 42 L106 120 L100 104 M82 42 L68 74 L86 90 M118 42 L132 74 L114 90 M106 120 L104 280 M58 190 H84 M116 190 H142 M162 186 L179 184 M21 184 L38 186",
    dots: [[112, 140], [112, 170], [112, 200]],
  },
  pants: {
    body: "M56 50 H144 L154 284 H110 L100 112 L90 284 H46 Z",
    lines: "M56 62 H144 M78 62 L84 160 M122 62 L116 160 M100 62 V112 M64 50 V62 M136 50 V62",
    clip: true,
  },
};

let __gid = 0;

/** Returns the inner SVG markup (no <svg> wrapper) for a garment */
function garmentShape(art, color, { hanger = true, dx = 0, dy = 0, scale = 1 } = {}) {
  const g = GARMENT_PATHS[art] || GARMENT_PATHS.tee;
  const id = "g" + ++__gid;
  const dark = isDark(color);
  const line = dark ? "rgba(255,255,255,.16)" : "rgba(0,0,0,.18)";
  const dot = dark ? "rgba(255,255,255,.35)" : "rgba(0,0,0,.28)";
  let hang = "";
  if (hanger) {
    hang = g.clip
      ? `<path d="M100 6 q9 0 9 9 q0 7 -9 11 v6 M58 32 H142" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
         <path d="M64 32 V52 M136 32 V52" stroke="currentColor" stroke-width="3"/><rect x="58" y="44" width="12" height="12" rx="2" fill="currentColor"/><rect x="130" y="44" width="12" height="12" rx="2" fill="currentColor"/>`
      : `<path d="M100 6 q9 0 9 9 q0 7 -9 11 v6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
         <path d="M100 32 L42 56 H158 Z" fill="none" stroke="#6b4a2b" stroke-width="5" stroke-linejoin="round"/>`;
  }
  return `
  <g transform="translate(${dx} ${dy}) scale(${scale})">
    <defs>
      <clipPath id="${id}c"><path d="${g.body}"/></clipPath>
      <linearGradient id="${id}s" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stop-color="#fff" stop-opacity=".22"/>
        <stop offset=".45" stop-color="#fff" stop-opacity="0"/>
        <stop offset="1" stop-color="#000" stop-opacity=".22"/>
      </linearGradient>
      <linearGradient id="${id}v" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#000" stop-opacity="0"/>
        <stop offset="1" stop-color="#000" stop-opacity=".14"/>
      </linearGradient>
    </defs>
    ${hang}
    <path d="${g.body}" fill="${color}"/>
    <g clip-path="url(#${id}c)">
      <rect width="200" height="300" fill="url(#${id}s)"/>
      <rect width="200" height="300" fill="url(#${id}v)"/>
    </g>
    <path d="${g.lines}" fill="none" stroke="${line}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    ${(g.dots || []).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${dot}"/>`).join("")}
    <path d="${g.body}" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="1"/>
  </g>`;
}

/** Full SVG of one product (or its photo) */
function productArt(p, { hanger = true } = {}) {
  if (p.image) return `<img src="${p.image}" alt="${p.name}" loading="lazy" />`;
  return `<svg viewBox="0 0 200 300" role="img" aria-label="${p.name}">${garmentShape(p.art, p.color, { hanger })}</svg>`;
}

/** Ghost-mannequin outfit: pants + inner top + outer top stacked */
function outfitArt(items) {
  const tops = items.filter((p) => p.art !== "pants");
  const pants = items.find((p) => p.art === "pants");
  const outer = tops[0];
  const inner = tops[1];
  let svg = "";
  if (pants) svg += garmentShape("pants", pants.color, { hanger: false, dy: 168 });
  if (inner && outer && outer.art !== inner.art) svg += garmentShape(inner.art, inner.color, { hanger: false, dx: 12, dy: 6, scale: 0.88 });
  if (outer) svg += garmentShape(outer.art, outer.color, { hanger: false });
  return `<svg viewBox="0 0 200 460" role="img" aria-label="Outfit">${svg}</svg>`;
}

function isDark(hex) {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b < 110;
}

/** Old-style product tile: white garment on the product's colour tile */
function tileArt(p) {
  if (p.image) return `<img src="${p.image}" alt="${p.name}" loading="lazy" />`;
  return `<svg viewBox="0 20 200 270" role="img" aria-label="${p.name}">${garmentShape(p.art, "#ffffff", { hanger: false })}</svg>`;
}
