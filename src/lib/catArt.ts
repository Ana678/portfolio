// Desenho do gatinho (visto de costas, sentado), compartilhado entre o site e o PDF do portfólio.
// viewBox 0 0 100 120: o corpo "senta" em y = 60; o rabo pende abaixo disso.

export const CAT_VIEWBOX = "0 0 100 120";

export const CAT = {
    body: "M29 60 C25 41 33 31 50 31 C67 31 75 41 71 60 Z",
    head: { cx: 50, cy: 22, r: 15.5 },
    ears: ["M36.5 15 L34 -1.5 L46.5 8.5 Z", "M63.5 15 L66 -1.5 L53.5 8.5 Z"],
    innerEars: ["M38 12 L36.6 3.5 L43.2 8.8 Z", "M62 12 L63.4 3.5 L56.8 8.8 Z"],
    collar: "M37 34.5 C44 38 56 38 63 34.5 L62.2 31.4 C55.5 34.4 44.5 34.4 37.8 31.4 Z",
    // Rabo em dois segmentos para um balanço mais natural: a base gira, a ponta acompanha com atraso.
    tailBase: { d: "M64 57 C76 59 81 68 80 82", pivot: "64px 57px" },
    tailTip: { d: "M80 82 C79 96 84 106 93 109", pivot: "80px 82px" },
    tailWidth: 6.5,
} as const;

// Versão estática em SVG (sem animação), usada no PDF.
export const catSvg = (opts: { body: string; ear: string; collar: string; className?: string }) => `
<svg class="${opts.className ?? ""}" viewBox="${CAT_VIEWBOX}" aria-hidden="true">
  <path d="${CAT.tailBase.d}" fill="none" stroke="${opts.body}" stroke-width="${CAT.tailWidth}" stroke-linecap="round"/>
  <path d="${CAT.tailTip.d}" fill="none" stroke="${opts.body}" stroke-width="${CAT.tailWidth}" stroke-linecap="round"/>
  <path d="${CAT.body}" fill="${opts.body}"/>
  ${CAT.ears.map((d) => `<path d="${d}" fill="${opts.body}"/>`).join("")}
  ${CAT.innerEars.map((d) => `<path d="${d}" fill="${opts.ear}"/>`).join("")}
  <circle cx="${CAT.head.cx}" cy="${CAT.head.cy}" r="${CAT.head.r}" fill="${opts.body}"/>
  <path d="${CAT.collar}" fill="${opts.collar}"/>
</svg>`;
