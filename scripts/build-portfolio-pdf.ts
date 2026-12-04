/**
 * Gera o portfólio completo em PDF (pt e en) a partir dos mesmos textos do site.
 *
 * Monta um HTML com a identidade visual do site e imprime com o Chrome headless.
 * Os PDFs vão para public/pdf/, e o botão "Versão completa" do site baixa esses arquivos.
 *
 * Uso: npm run build:portfolio-pdf
 * Requer Google Chrome instalado (ou CHROME_PATH apontando para ele).
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync, rmSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { translations, type Language } from "../src/i18n/translations";
import type { ProjectDetails } from "../src/i18n/types";
import { catSvg } from "../src/lib/catArt";

const ROOT = resolve(import.meta.dirname, "..");
const PUBLIC = join(ROOT, "public");
const OUT_DIR = join(PUBLIC, "pdf");
const CHROME = process.env.CHROME_PATH ?? "google-chrome";

const CONTACT = {
    email: "anaaraujo.dev@gmail.com",
    phone: "+55 (84) 99842-2170",
    linkedin: "linkedin.com/in/ana678",
    github: "github.com/Ana678",
    site: "ana-carolina.dev",
};

const labels = {
    pt: {
        portfolio: "Portfólio",
        role: "Desenvolvedora Full Stack",
        roleDetail: "React · React Native · NestJS · TypeScript",
        location: "Natal, RN · Brasil",
        about: "Sobre mim",
        numbers: [
            { value: "2.300+", label: "pedidos processados por um sistema que publiquei e mantenho" },
            { value: "3", label: "produtos para clientes reais sob minha responsabilidade de ponta a ponta" },
            { value: "2022", label: "início no desenvolvimento, com 4 anos entre design e engenharia" },
        ],
        journey: "Trajetória",
        work: "Experiência",
        education: "Formação",
        skills: "Habilidades",
        projects: "Projetos",
        projectsIntro: "Cases selecionados, do requisito ao código em produção.",
        problem: "O problema",
        solution: "A solução",
        results: "Resultados",
        contactTitle: "Vamos conversar?",
        contactText: "Estou aberta a novas oportunidades como desenvolvedora full stack. Será um prazer conversar sobre como posso contribuir com o seu time.",
        file: "Ana_Carolina_Portfolio.pdf",
    },
    en: {
        portfolio: "Portfolio",
        role: "Full Stack Developer",
        roleDetail: "React · React Native · NestJS · TypeScript",
        location: "Natal, RN · Brazil",
        about: "About me",
        numbers: [
            { value: "2,300+", label: "orders processed by a system I shipped and maintain" },
            { value: "3", label: "products for real clients that I own end to end" },
            { value: "2022", label: "started building software, with 4 years between design and engineering" },
        ],
        journey: "Journey",
        work: "Experience",
        education: "Education",
        skills: "Skills",
        projects: "Projects",
        projectsIntro: "Selected cases, from requirements to production code.",
        problem: "The problem",
        solution: "The solution",
        results: "Results",
        contactTitle: "Let's talk?",
        contactText: "I'm open to new opportunities as a full stack developer. I'd be glad to talk about how I can contribute to your team.",
        file: "Ana_Carolina_Portfolio_EN.pdf",
    },
} as const;

const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const asset = (p: string) => pathToFileURL(join(PUBLIC, p)).href;

// O mesmo gatinho do site, em versão estática.
const cat = (cls: string, body = "#333333", collar = "#6B8E77") =>
    catSvg({ className: cls, body, ear: "#CC998D", collar });

const page = (body: string, cls = "") => `<section class="page ${cls}">${body}</section>`;

const footer = (n: number, lang: Language) =>
    `<footer><span>Ana Carolina · ${labels[lang].portfolio}</span><span>${String(n).padStart(2, "0")}</span></footer>`;

function cover(lang: Language) {
    const l = labels[lang];
    const t = translations[lang];
    return page(
        `
    <div class="blob blob-a"></div><div class="blob blob-b"></div><div class="blob blob-c"></div>
    <div class="cover-text">
      <p class="eyebrow">${l.portfolio} · ${new Date().getFullYear()}</p>
      <h1><em>Ana</em><br/>Carolina</h1>
      <div class="rule"></div>
      <p class="cover-role">${l.role}</p>
      <p class="cover-detail">${l.roleDetail}</p>
      <p class="cover-quote">${esc(t.hero.title)}</p>
    </div>
    <div class="cover-photo"><img src="${asset("assets/img/perfil.png")}" alt=""/></div>
    <div class="cover-contact">${CONTACT.site} · ${CONTACT.email} · ${l.location}</div>`,
        "cover"
    );
}

function about(lang: Language, n: number) {
    const l = labels[lang];
    const t = translations[lang];
    const work = t.about.timeline.filter((i) => i.type === "work").reverse();
    const edu = t.about.timeline.filter((i) => i.type === "education").reverse();
    return page(
        `
    <p class="eyebrow">${l.about}</p>
    <div class="about-grid">
      <div>
        <h2>${esc(t.hero.title)}</h2>
        <p class="lead">${esc(t.hero.subtitle)}</p>
        <p class="body">${esc(t.about.intro)}</p>
        <div class="numbers">
          ${l.numbers.map((x) => `<div class="number"><strong>${x.value}</strong><span>${esc(x.label)}</span></div>`).join("")}
        </div>
      </div>
      <div class="timeline">
        <h3>${l.work}</h3>
        ${work
            .map(
                (i) => `<div class="tl-item">
            <span class="tl-year">${esc(i.year)}</span>
            <div><p class="tl-title">${esc(i.title)}</p><p class="tl-inst">${esc(i.institution)}</p></div>
          </div>`
            )
            .join("")}
        <h3>${l.education}</h3>
        ${edu
            .map(
                (i) => `<div class="tl-item edu">
            <span class="tl-year">${esc(i.year)}</span>
            <div><p class="tl-title">${esc(i.title)}</p><p class="tl-inst">${esc(i.institution)}</p></div>
          </div>`
            )
            .join("")}
      </div>
    </div>
    ${footer(n, lang)}`
    );
}

function skills(lang: Language, n: number) {
    const l = labels[lang];
    const t = translations[lang];
    return page(
        `
    <p class="eyebrow">${l.skills}</p>
    <h2>${esc(t.bento.tech.title)}</h2>
    <div class="skills-grid">
      ${t.bento.tech.categories
          .map(
              (c) => `<div class="skill-card">
          <h3>${esc(c.name)}</h3>
          <p>${esc(c.description)}</p>
          <div class="chips">${c.skills.map((s) => `<span>${esc(s.name)}</span>`).join("")}</div>
        </div>`
          )
          .join("")}
      <div class="skill-card accent">
        <h3>${esc(t.bento.soft.title)}</h3>
        <p>${esc(t.bento.soft.description)}</p>
        <h3>${esc(t.bento.ai.title)}</h3>
        <p>${esc(t.bento.ai.description)}</p>
      </div>
    </div>
    ${footer(n, lang)}`
    );
}

function projectsDivider(lang: Language, n: number, count: number) {
    const l = labels[lang];
    return page(
        `
    <div class="blob blob-d"></div>
    <div class="divider-text">
      <p class="eyebrow light">${l.projects}</p>
      <h2 class="big">${String(count).padStart(2, "0")} <em>${l.projects.toLowerCase()}</em></h2>
      <p>${l.projectsIntro}</p>
    </div>
    ${cat("divider-cat", "#F9F9F7", "#CC998D")}
    ${footer(n, lang)}`,
        "divider"
    );
}

function project(p: ProjectDetails, idx: number, lang: Language, n: number) {
    const l = labels[lang];
    const [name, subtitle] = p.title.split(" - ");
    const visual = p.imgs.length
        ? `<img src="${asset(p.imgs[0])}" alt=""/>`
        : `<div class="placeholder"><span>${esc(name)}</span></div>`;
    const solution = p.solution ?? "";
    const long = solution.length > 900;
    return page(
        `
    <div class="project ${long ? "dense" : ""}">
      <div class="project-side">
        <div class="project-visual">
          ${visual}
          <span class="project-index">${String(idx + 1).padStart(2, "0")}</span>
        </div>
        ${
            p.results?.length
                ? `<h4>${l.results}</h4><ul>${p.results.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>`
                : ""
        }
      </div>
      <div class="project-text">
        <p class="eyebrow">${esc(subtitle ?? l.projects)}</p>
        <h2>${esc(name)}</h2>
        <p class="lead">${esc(p.description)}</p>
        <div class="chips">${p.tags.map((tg) => `<span>${esc(tg)}</span>`).join("")}</div>
        ${p.problem ? `<h4>${l.problem}</h4><p class="body">${esc(p.problem)}</p>` : ""}
        ${solution ? `<h4>${l.solution}</h4><p class="body">${esc(solution)}</p>` : ""}
      </div>
    </div>
    ${footer(n, lang)}`
    );
}

function contact(lang: Language) {
    const l = labels[lang];
    const rows = [
        ["E-mail", CONTACT.email],
        ["WhatsApp", CONTACT.phone],
        ["LinkedIn", CONTACT.linkedin],
        ["GitHub", CONTACT.github],
        ["Site", CONTACT.site],
    ];
    return page(
        `
    <div class="blob blob-e"></div>
    <div class="contact-text">
      <p class="eyebrow light">${l.portfolio}</p>
      <h2 class="big">${l.contactTitle}</h2>
      <p>${l.contactText}</p>
      <dl>${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>
    </div>
    ${cat("contact-cat", "#CC998D", "#F9F9F7")}`,
        "contact"
    );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap');
@page { size: A4 landscape; margin: 0; }
:root { --cream:#F9F9F7; --paper:#F2F1EC; --sage:#6B8E77; --sage-l:#DCE5DE; --terra:#CC998D; --terra-l:#F1E1DC; --ink:#333; --muted:#737373; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font-family: Inter, sans-serif; color: var(--ink); background: var(--cream); }
.page { width: 297mm; height: 210mm; position: relative; overflow: hidden; padding: 18mm 20mm 16mm; page-break-after: always; background: var(--cream); }
h1, h2, h3 { font-family: 'Playfair Display', serif; font-weight: 400; }
h2 { font-size: 26pt; line-height: 1.15; margin-bottom: 4mm; }
h2.big { font-size: 46pt; }
em { font-style: italic; color: var(--sage); }
.eyebrow { font-size: 7.5pt; letter-spacing: .25em; text-transform: uppercase; color: var(--sage); margin-bottom: 4mm; font-weight: 500; }
.eyebrow.light { color: var(--sage-l); }
.lead { font-family: 'Playfair Display', serif; font-style: italic; font-size: 11.5pt; line-height: 1.5; color: #555; margin-bottom: 4mm; }
.body { font-size: 8.6pt; line-height: 1.6; color: #4a4a4a; }
footer { position: absolute; left: 20mm; right: 20mm; bottom: 8mm; display: flex; justify-content: space-between; font-size: 7pt; color: var(--muted); letter-spacing: .08em; border-top: .3mm solid #e3e2dc; padding-top: 2.5mm; }
.blob { position: absolute; border-radius: 50%; }

/* capa */
.cover { padding: 0; }
.blob-a { width: 150mm; height: 150mm; background: var(--sage-l); right: -30mm; top: -40mm; }
.blob-b { width: 60mm; height: 60mm; background: var(--terra-l); right: 118mm; bottom: -18mm; }
.blob-c { width: 18mm; height: 18mm; background: var(--terra); right: 112mm; top: 32mm; }
.cover-text { position: absolute; left: 22mm; top: 34mm; width: 130mm; }
.cover h1 { font-size: 64pt; line-height: 1.02; }
.cover h1 em { color: var(--ink); }
.rule { width: 22mm; height: .8mm; background: var(--terra); margin: 7mm 0 6mm; }
.cover-role { font-size: 14pt; font-weight: 500; }
.cover-detail { font-size: 9.5pt; color: var(--muted); margin-top: 1.5mm; letter-spacing: .04em; }
.cover-quote { font-family: 'Playfair Display', serif; font-style: italic; font-size: 13pt; color: var(--sage); margin-top: 12mm; }
.cover-photo { position: absolute; right: 26mm; top: 38mm; width: 92mm; height: 118mm; border-radius: 46mm 46mm 6mm 6mm; overflow: hidden; border: 2mm solid var(--cream); box-shadow: 0 6mm 14mm rgba(51,51,51,.12); }
.cover-photo img { width: 100%; height: 100%; object-fit: cover; }
.cover-contact { position: absolute; left: 22mm; bottom: 14mm; font-size: 8pt; color: var(--muted); letter-spacing: .06em; }

/* sobre */
.about-grid { display: grid; grid-template-columns: 1.15fr 1fr; gap: 14mm; }
.about-grid .body { font-size: 9.5pt; }
.numbers { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4mm; margin-top: 9mm; }
.number { background: var(--paper); border-radius: 4mm; padding: 5mm 4mm; }
.number strong { display: block; font-family: 'Playfair Display', serif; font-weight: 500; font-size: 24pt; color: var(--sage); line-height: 1; margin-bottom: 2.5mm; }
.number span { font-size: 7.4pt; line-height: 1.45; color: #555; display: block; }
.timeline h3 { font-size: 13pt; margin: 0 0 3mm; color: var(--ink); }
.timeline h3 + .tl-item { margin-top: 0; }
.timeline .tl-item + h3 { margin-top: 6mm; }
.tl-item { display: grid; grid-template-columns: 26mm 1fr; gap: 3mm; padding: 2.3mm 0; border-bottom: .3mm solid #e8e7e1; }
.tl-year { font-size: 7.2pt; font-weight: 600; color: var(--sage); letter-spacing: .04em; padding-top: .6mm; }
.tl-title { font-size: 9pt; font-weight: 500; }
.tl-inst { font-size: 7.6pt; color: var(--terra); margin-top: .5mm; }

/* habilidades */
.skills-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5mm; margin-top: 3mm; }
.skill-card { background: var(--paper); border-radius: 4mm; padding: 6mm; }
.skill-card h3 { font-size: 13pt; margin-bottom: 2mm; }
.skill-card p { font-size: 7.8pt; line-height: 1.5; color: #555; margin-bottom: 3.5mm; }
.skill-card.accent { background: var(--sage); color: var(--cream); }
.skill-card.accent p { color: #eef2ef; }
.chips { display: flex; flex-wrap: wrap; gap: 1.6mm; margin-bottom: 4mm; }
.chips span { font-size: 7.2pt; padding: 1.1mm 2.8mm; border-radius: 10mm; background: var(--cream); border: .3mm solid #ddd9d0; color: #444; }
.skill-card .chips { margin-bottom: 0; }

/* divisória */
.divider { background: var(--sage); color: var(--cream); }
.divider footer { color: var(--sage-l); border-color: rgba(255,255,255,.25); }
.blob-d { width: 170mm; height: 170mm; background: rgba(255,255,255,.08); right: -40mm; top: -30mm; }
.divider-text { position: absolute; left: 22mm; top: 62mm; width: 160mm; }
.divider-text em { color: var(--terra-l); }
.divider-text p:last-child { font-family: 'Playfair Display', serif; font-style: italic; font-size: 14pt; margin-top: 4mm; color: #eef2ef; }
/* senta na linha do rodapé */
.divider-cat { position: absolute; right: 40mm; bottom: -10.5mm; width: 40mm; overflow: visible; }

/* projeto */
.project { display: grid; grid-template-columns: 132mm 1fr; gap: 10mm; height: 100%; }
.project-visual { position: relative; border-radius: 5mm; overflow: hidden; background: var(--paper); aspect-ratio: 3 / 2; margin-bottom: 2mm; }
.project-visual img { width: 100%; height: 100%; object-fit: cover; }
.placeholder { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: linear-gradient(140deg, var(--terra) 0%, var(--terra-l) 55%, var(--sage-l) 100%); }
.placeholder span { font-family: 'Playfair Display', serif; font-style: italic; font-size: 30pt; color: var(--ink); text-align: center; padding: 10mm; }
.project-index { position: absolute; left: 5mm; bottom: 4mm; font-family: 'Playfair Display', serif; font-style: italic; font-size: 40pt; color: var(--cream); text-shadow: 0 1mm 4mm rgba(0,0,0,.25); }
.project-text h2 { font-size: 24pt; margin-bottom: 2mm; }
.project-text .lead { font-size: 10pt; }
.project h4 { font-size: 7pt; letter-spacing: .2em; text-transform: uppercase; color: var(--terra); margin: 3.5mm 0 1.3mm; font-weight: 600; }
.project ul { list-style: none; }
.project li { font-size: 8.4pt; line-height: 1.5; padding-left: 4mm; position: relative; margin-bottom: 1mm; color: #4a4a4a; }
.project li::before { content: ""; position: absolute; left: 0; top: 1.7mm; width: 1.6mm; height: 1.6mm; border-radius: 50%; background: var(--sage); }
.project .body { font-size: 9.4pt; line-height: 1.7; }
.project li { font-size: 9pt; line-height: 1.55; margin-bottom: 1.6mm; }
.project h4 { margin-top: 5mm; }
.project-text .lead { font-size: 11pt; }
.project.dense .body, .project.dense li { font-size: 7.9pt; line-height: 1.55; }
.project.dense .lead { font-size: 9pt; }

/* contato */
.contact { background: var(--ink); color: var(--cream); }
.blob-e { width: 140mm; height: 140mm; background: var(--sage); opacity: .35; right: -30mm; bottom: -50mm; }
.contact-text { position: absolute; left: 22mm; top: 34mm; width: 150mm; }
.contact-text > p:not(.eyebrow) { font-family: 'Playfair Display', serif; font-style: italic; font-size: 13pt; line-height: 1.5; color: #ddd; margin: 2mm 0 10mm; }
.contact-text dl { display: grid; grid-template-columns: 30mm 1fr; row-gap: 3.5mm; font-size: 10pt; }
.contact-text dt { color: var(--terra); font-size: 7.5pt; letter-spacing: .2em; text-transform: uppercase; padding-top: .8mm; }
.contact-cat { position: absolute; right: 48mm; bottom: 40mm; width: 46mm; overflow: visible; }
`;

// As imagens do site são grandes (até 8 MB); antes de imprimir, cada uma é redesenhada
// em no máximo 1600 px e convertida para JPEG, para o PDF ficar leve.
// Roda de forma síncrona no evento "load" (quando todas as imagens já carregaram), assim o
// Chrome só imprime depois da troca, sem corrida.
const SHRINK_IMAGES = `
window.addEventListener("load", () => {
  for (const img of document.images) {
    const scale = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement("canvas");
    c.width = Math.round(img.naturalWidth * scale);
    c.height = Math.round(img.naturalHeight * scale);
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#F9F9F7";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(img, 0, 0, c.width, c.height);
    img.src = c.toDataURL("image/jpeg", 0.82);
  }
});`;

function buildHtml(lang: Language) {
    const t = translations[lang];
    const projects = t.portfolio.projects;
    let n = 2;
    const pages = [
        cover(lang),
        about(lang, n++),
        skills(lang, n++),
        projectsDivider(lang, n++, projects.length),
        ...projects.map((p, i) => project(p, i, lang, n++)),
        contact(lang),
    ];
    return `<!doctype html><html lang="${lang === "pt" ? "pt-BR" : "en"}"><head><meta charset="utf-8"/>
<title>Ana Carolina · ${labels[lang].portfolio}</title><style>${CSS}</style></head><body>${pages.join("")}
<script>${SHRINK_IMAGES}</script></body></html>`;
}

mkdirSync(OUT_DIR, { recursive: true });
const work = mkdtempSync(join(tmpdir(), "portfolio-pdf-"));
try {
    for (const lang of ["pt", "en"] as Language[]) {
        const html = join(work, `portfolio-${lang}.html`);
        writeFileSync(html, buildHtml(lang));
        const out = join(OUT_DIR, labels[lang].file);
        execFileSync(CHROME, [
            "--headless",
            "--disable-gpu",
            "--allow-file-access-from-files",
            "--no-pdf-header-footer",
            "--virtual-time-budget=10000",
            `--print-to-pdf=${out}`,
            pathToFileURL(html).href,
        ], { stdio: "ignore" });
        console.log(`✓ ${out}`);
    }
} finally {
    rmSync(work, { recursive: true, force: true });
}
