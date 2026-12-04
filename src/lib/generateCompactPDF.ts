import { jsPDF } from "jspdf";
import { Language } from "@/i18n/translations";

type RGB = [number, number, number];

const COLOR = {
    text: [33, 33, 33] as RGB,
    muted: [90, 90, 90] as RGB,
    link: [17, 85, 204] as RGB,
    rule: [180, 180, 180] as RGB,
};

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN_X = 20;
const MARGIN_TOP = 20;
const MARGIN_BOTTOM = 18;
const CONTENT_W = PAGE_W - MARGIN_X * 2;

const BODY_SIZE = 10;
const LINE_H = 4.9;
const BULLET_INDENT = 7;

interface Segment {
    text: string;
    bold?: boolean;
    italic?: boolean;
    url?: string;
}

// A bullet is plain text, or a lead (shown in bold) followed by its text.
type Bullet = string | { lead: string; text: string };

interface Experience {
    company: string;
    role: string;
    period: string;
    bullets: Bullet[];
}

interface Education {
    institution: string;
    degrees: string[];
}

interface CompactContent {
    role: string;
    location: string;
    labels: {
        summary: string;
        skills: string;
        experience: string;
        projects: string;
        education: string;
    };
    summary: string;
    skills: { label: string; value: string }[];
    experience: Experience[];
    projects: { name: string; description: string }[];
    education: Education[];
    fileName: string;
}

const content: Record<Language, CompactContent> = {
    pt: {
        role: "Desenvolvedora Full Stack | React · React Native · Node.js (NestJS) · TypeScript",
        location: "Natal, RN, Brasil",
        labels: {
            summary: "Resumo Profissional",
            skills: "Habilidades Técnicas",
            experience: "Experiência Profissional",
            projects: "Projetos Acadêmicos e Pessoais",
            education: "Formação Acadêmica",
        },
        summary:
            "Desenvolvedora Full Stack com experiência em desenvolvimento desde 2022 e forte bagagem em produto e UX/UI, construída em 4 anos atuando entre design e engenharia. Atuo no Instituto Metrópole Digital (IMD/UFRN) na modernização dos sistemas da Inova Sistemas Eletrônicos e sou responsável, de ponta a ponta, por três produtos para clientes reais, entre eles um marketplace mobile em produção e um sistema de pedidos com mais de 2.300 pedidos processados. Trabalho com React, React Native, Node.js, NestJS, TypeScript e PostgreSQL, com testes automatizados, CI/CD, Docker e deploy em nuvem. Meu diferencial é transformar necessidades de negócio em produtos completos: do requisito e do protótipo até o código em produção.",
        skills: [
            { label: "Front-end & Mobile", value: "React, React Native (Expo), Next.js, TypeScript, JavaScript, TanStack Router/Query, Material UI, Tailwind CSS, PWA." },
            { label: "Back-end", value: "Node.js, NestJS, Prisma, APIs REST, OpenAPI, Java, Spring Boot, PHP, Python." },
            { label: "Qualidade", value: "Testes unitários e e2e (Vitest, JUnit), revisão de código, ADRs, Git." },
            { label: "Infraestrutura & DevOps", value: "Docker, CI/CD (GitHub Actions), Google Cloud Run, Cloudflare (Workers, R2), armazenamento S3, Monorepo (Turborepo, Bun workspaces)." },
            { label: "Bancos de Dados", value: "PostgreSQL, MySQL, MongoDB, Firebase." },
            { label: "Produto & Design", value: "Figma, UX/UI, prototipagem de alta fidelidade, design systems, engenharia de requisitos, Scrum, Kanban." },
            { label: "Idiomas", value: "Português (nativo), Inglês (intermediário), Espanhol (básico)." },
        ],
        experience: [
            {
                company: "Instituto Metrópole Digital (IMD/UFRN) · Inova Sistemas Eletrônicos",
                role: "Desenvolvedora Full Stack",
                period: "2026 – Atual",
                bullets: [
                    "Atuo na nova versão do N-Edit, editor de roteiros e mensagens para os painéis eletrônicos de ônibus da Inova, migrando o sistema legado para um monorepo que unifica o ecossistema de aplicações da empresa.",
                    "Desenvolvo com React, TypeScript, Material UI e Turborepo, reaproveitando componentes compartilhados, login unificado (OAuth) e pipelines de CI/CD por ambiente.",
                    "Contribuo com a documentação técnica do time por meio de ADRs, issues padronizadas e fluxo de revisão de código.",
                ],
            },
            {
                company: "Desenvolvedora Full Stack Freelance",
                role: "Responsável de ponta a ponta: produto, design, desenvolvimento, infraestrutura e manutenção",
                period: "2026 – Atual",
                bullets: [
                    { lead: "Massas São José", text: "PWA de gestão de pedidos, clientes e logística para um negócio de massas artesanais, projetado mobile-first. Publicado e mantido por mim, já processou mais de 2.300 pedidos. Stack: React, Node.js, PostgreSQL." },
                    { lead: "Tô Aqui Web", text: "marketplace de serviços locais publicado em produção. Desenvolvi o app mobile em React Native (Expo), a API em NestJS com Prisma e PostgreSQL (autenticação JWT, pagamentos via Mercado Pago com webhooks idempotentes, verificação de prestadores com Cloudflare R2) e o painel administrativo em React. Infraestrutura com Docker multi-stage, CI/CD no GitHub Actions com testes e migrations automáticas e deploy no Google Cloud Run." },
                    { lead: "Método LG", text: "plataforma de cursos para concursos policiais. API em NestJS com Prisma e PostgreSQL (cursos, banco de questões, provas, desempenho, pedidos e permissões por perfil; sessão em cookie HttpOnly, Argon2, login Google, rate limiting e upload via URLs pré-assinadas S3). Front-end em monorepo com 3 apps React (TanStack Router e Query) e cliente tipado gerado do contrato OpenAPI. Testes unitários e e2e com Vitest." },
                ],
            },
            {
                company: "Datavence",
                role: "Desenvolvedora & Designer de Produto",
                period: "2022 – 2026",
                bullets: [
                    "Desenvolvi sistemas web de ponta a ponta (PHP, JavaScript, PostgreSQL) para os setores de compliance e eleitoral e, na sequência, assumi o foco em produto e UX/UI: engenharia de requisitos, design de dashboards complexos e a ponte entre as equipes de produto e desenvolvimento.",
                ],
            },
            {
                company: "1Gov",
                role: "Designer UX/UI",
                period: "2025 – 2026",
                bullets: [
                    "Liderei o design de UX/UI de um sistema de gestão hospitalar para o setor público, redesenhando fluxos clínicos críticos em interfaces intuitivas e acessíveis para profissionais de saúde.",
                ],
            },
        ],
        projects: [
            {
                name: "TourAi",
                description:
                    "Plataforma que usa IA generativa para criar roteiros de viagem personalizados. Stack: React, Next.js, Spring Boot, PostgreSQL.",
            },
            {
                name: "SAPSSense",
                description:
                    "Sistema de apoio à decisão clínica em UTI que integra machine learning ao modelo SAPS III para predição de mortalidade. Stack: Python, Flask.",
            },
            {
                name: "CookUP",
                description:
                    "App de compartilhamento de receitas com mecânicas de rede social e gamificação. Stack: Flutter, Dart, Firebase.",
            },
        ],
        education: [
            {
                institution: "Universidade Federal do Rio Grande do Norte (UFRN) | Natal, RN",
                degrees: [
                    "Engenharia de Software (2º ciclo) | 70% concluído · Previsão: 2027",
                    "Bacharelado em Tecnologia da Informação | Concluído: 2022 – 2025",
                ],
            },
            {
                institution: "Instituto Federal do Rio Grande do Norte (IFRN) | Caicó, RN",
                degrees: ["Técnico em Informática Integrado ao Ensino Médio | Concluído: 2017 – 2021"],
            },
        ],
        fileName: "Ana_Carolina_Curriculo_Desenvolvedora_Full_Stack.pdf",
    },
    en: {
        role: "Full Stack Developer | React · React Native · Node.js (NestJS) · TypeScript",
        location: "Natal, RN, Brazil",
        labels: {
            summary: "Professional Summary",
            skills: "Technical Skills",
            experience: "Professional Experience",
            projects: "Academic and Personal Projects",
            education: "Education",
        },
        summary:
            "Full Stack Developer building software since 2022, with a strong product and UX/UI background from 4 years working between design and engineering. I work at the Instituto Metrópole Digital (IMD/UFRN) modernizing Inova Sistemas Eletrônicos' systems, and I own three products for real clients end to end, including a mobile marketplace in production and an ordering system that has processed 2,300+ orders. I work with React, React Native, Node.js, NestJS, TypeScript and PostgreSQL, with automated testing, CI/CD, Docker and cloud deployment. My edge is turning business needs into complete products: from requirements and prototypes to production code.",
        skills: [
            { label: "Front-end & Mobile", value: "React, React Native (Expo), Next.js, TypeScript, JavaScript, TanStack Router/Query, Material UI, Tailwind CSS, PWA." },
            { label: "Back-end", value: "Node.js, NestJS, Prisma, REST APIs, OpenAPI, Java, Spring Boot, PHP, Python." },
            { label: "Quality", value: "Unit and e2e testing (Vitest, JUnit), code review, ADRs, Git." },
            { label: "Infrastructure & DevOps", value: "Docker, CI/CD (GitHub Actions), Google Cloud Run, Cloudflare (Workers, R2), S3 storage, Monorepo (Turborepo, Bun workspaces)." },
            { label: "Databases", value: "PostgreSQL, MySQL, MongoDB, Firebase." },
            { label: "Product & Design", value: "Figma, UX/UI, high-fidelity prototyping, design systems, requirements engineering, Scrum, Kanban." },
            { label: "Languages", value: "Portuguese (native), English (intermediate), Spanish (basic)." },
        ],
        experience: [
            {
                company: "Instituto Metrópole Digital (IMD/UFRN) · Inova Sistemas Eletrônicos",
                role: "Full Stack Developer",
                period: "2026 – Present",
                bullets: [
                    "I work on the new version of N-Edit, Inova's route and message editor for electronic bus signs, migrating the legacy system into a monorepo that unifies the company's application ecosystem.",
                    "I develop with React, TypeScript, Material UI and Turborepo, reusing shared components, unified login (OAuth) and per-environment CI/CD pipelines.",
                    "I contribute to the team's technical documentation through ADRs, standardized issues and a code review workflow.",
                ],
            },
            {
                company: "Freelance Full Stack Developer",
                role: "End-to-end ownership: product, design, development, infrastructure and maintenance",
                period: "2026 – Present",
                bullets: [
                    { lead: "Massas São José", text: "mobile-first order, customer and delivery management PWA for an artisanal pasta business. Published and maintained by me, it has processed 2,300+ orders. Stack: React, Node.js, PostgreSQL." },
                    { lead: "Tô Aqui Web", text: "local services marketplace live in production. I built the React Native (Expo) mobile app, the NestJS API with Prisma and PostgreSQL (JWT authentication, Mercado Pago payments with idempotent webhooks, provider verification with Cloudflare R2) and the React admin panel. Infrastructure with a multi-stage Docker image, GitHub Actions CI/CD with automated tests and migrations, and deployment to Google Cloud Run." },
                    { lead: "Método LG", text: "course platform for police entrance exams. NestJS API with Prisma and PostgreSQL (courses, question bank, exams, performance, orders and role-based permissions; HttpOnly cookie sessions, Argon2, Google sign-in, rate limiting and S3 presigned uploads). Front-end monorepo with 3 React apps (TanStack Router and Query) and a typed client generated from the OpenAPI contract. Unit and e2e tests with Vitest." },
                ],
            },
            {
                company: "Datavence",
                role: "Developer & Product Designer",
                period: "2022 – 2026",
                bullets: [
                    "Built end-to-end web systems (PHP, JavaScript, PostgreSQL) for the compliance and electoral sectors, then moved to a product and UX/UI focus: requirements engineering, complex dashboard design and bridging product and development teams.",
                ],
            },
            {
                company: "1Gov",
                role: "UX/UI Designer",
                period: "2025 – 2026",
                bullets: [
                    "Led UX/UI design for a public-sector hospital management system, redesigning critical clinical workflows into intuitive and accessible interfaces for healthcare professionals.",
                ],
            },
        ],
        projects: [
            {
                name: "TourAi",
                description:
                    "Platform that uses generative AI to create personalized travel itineraries. Stack: React, Next.js, Spring Boot, PostgreSQL.",
            },
            {
                name: "SAPSSense",
                description:
                    "ICU clinical decision support system integrating machine learning with the SAPS III model to predict mortality. Stack: Python, Flask.",
            },
            {
                name: "CookUP",
                description:
                    "Recipe sharing app with social network and gamification mechanics. Stack: Flutter, Dart, Firebase.",
            },
        ],
        education: [
            {
                institution: "Federal University of Rio Grande do Norte (UFRN) | Natal, Brazil",
                degrees: [
                    "Software Engineering (2nd cycle) | 70% completed · Expected: 2027",
                    "Bachelor's in Information Technology | Completed: 2022 – 2025",
                ],
            },
            {
                institution: "Federal Institute of Rio Grande do Norte (IFRN) | Caicó, Brazil",
                degrees: ["Technical High School in Computer Science (Integrated) | Completed: 2017 – 2021"],
            },
        ],
        fileName: "Ana_Carolina_Resume_Full_Stack_Developer.pdf",
    },
};

const setText = (doc: jsPDF, c: RGB) => doc.setTextColor(c[0], c[1], c[2]);

const fontStyle = (s: Segment) =>
    s.bold && s.italic ? "bolditalic" : s.bold ? "bold" : s.italic ? "italic" : "normal";

class Writer {
    y = MARGIN_TOP;

    constructor(private doc: jsPDF) {}

    ensure(needed: number) {
        if (this.y + needed > PAGE_H - MARGIN_BOTTOM) {
            this.doc.addPage();
            this.y = MARGIN_TOP;
        }
    }

    // Lays out mixed bold/italic/link segments word by word, wrapping within maxWidth.
    rich(segments: Segment[], x: number, maxWidth: number, size = BODY_SIZE, lineH = LINE_H) {
        const doc = this.doc;
        doc.setFontSize(size);

        const words: { text: string; seg: Segment }[] = [];
        segments.forEach((seg) => {
            seg.text.split(/(\s+)/).forEach((w) => {
                if (w) words.push({ text: w, seg });
            });
        });

        // Consecutive words with the same style are drawn as one string so the
        // viewer's own spacing is used instead of per-word positioning.
        let runs: { text: string; seg: Segment; x: number }[] = [];
        const flush = () => {
            runs.forEach((run) => {
                const text = run.text.trimEnd();
                if (!text) return;
                doc.setFont("helvetica", fontStyle(run.seg));
                setText(doc, run.seg.url ? COLOR.link : COLOR.text);
                if (run.seg.url) {
                    doc.textWithLink(text, run.x, this.y, { url: run.seg.url });
                    doc.setDrawColor(COLOR.link[0], COLOR.link[1], COLOR.link[2]);
                    doc.setLineWidth(0.15);
                    doc.line(run.x, this.y + 0.6, run.x + doc.getTextWidth(text), this.y + 0.6);
                } else {
                    doc.text(text, run.x, this.y);
                }
            });
            runs = [];
        };

        let cx = x;
        this.ensure(lineH);
        words.forEach(({ text, seg }) => {
            doc.setFont("helvetica", fontStyle(seg));
            const isSpace = /^\s+$/.test(text);
            const w = doc.getTextWidth(text);
            if (!isSpace && cx + w > x + maxWidth && cx > x) {
                flush();
                this.y += lineH;
                this.ensure(lineH);
                cx = x;
            }
            if (isSpace && cx === x) return;
            const last = runs[runs.length - 1];
            if (last && last.seg === seg) {
                last.text += text;
            } else {
                runs.push({ text, seg, x: cx });
            }
            cx += w;
        });
        flush();
        this.y += lineH;
    }

    bullet(segments: Segment[]) {
        this.ensure(LINE_H);
        this.doc.setFillColor(COLOR.text[0], COLOR.text[1], COLOR.text[2]);
        this.doc.circle(MARGIN_X + 3, this.y - 1.2, 0.7, "F");
        this.rich(segments, MARGIN_X + BULLET_INDENT, CONTENT_W - BULLET_INDENT);
        this.y += 0.6;
    }

    section(title: string) {
        this.ensure(16);
        this.y += 4;
        this.doc.setFont("helvetica", "bold");
        this.doc.setFontSize(11);
        setText(this.doc, COLOR.text);
        this.doc.text(title.toUpperCase(), MARGIN_X, this.y);
        this.y += 6.5;
    }
}

export const generateCompactPDF = (lang: Language) => {
    const c = content[lang];
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const w = new Writer(doc);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    setText(doc, COLOR.text);
    doc.text("ANA CAROLINA", MARGIN_X, w.y + 2);
    w.y += 10;

    doc.setFont("helvetica", "italic");
    doc.setFontSize(10.5);
    setText(doc, COLOR.muted);
    doc.text(c.role, MARGIN_X, w.y);
    w.y += 7;

    w.rich(
        [
            { text: `${c.location} | +55 (84) 99842-2170 | anaaraujo.dev@gmail.com | LinkedIn: ` },
            { text: "linkedin.com/in/ana678", url: "https://linkedin.com/in/ana678" },
            { text: " | GitHub: " },
            { text: "github.com/Ana678", url: "https://github.com/Ana678" },
            { text: " | Portfolio: " },
            { text: "ana-carolina.dev", url: "https://ana-carolina.dev" },
        ],
        MARGIN_X,
        CONTENT_W
    );

    w.y += 2;
    doc.setDrawColor(COLOR.rule[0], COLOR.rule[1], COLOR.rule[2]);
    doc.setLineWidth(0.3);
    doc.line(MARGIN_X, w.y, PAGE_W - MARGIN_X, w.y);
    w.y += 4;

    w.section(c.labels.summary);
    w.rich([{ text: c.summary }], MARGIN_X, CONTENT_W);

    w.section(c.labels.experience);
    c.experience.forEach((exp) => {
        w.ensure(LINE_H * 3);
        w.rich(
            [
                { text: exp.company, bold: true },
                { text: " | " },
                { text: exp.role, italic: true },
                { text: ` | ${exp.period}` },
            ],
            MARGIN_X,
            CONTENT_W
        );
        w.y += 1.5;
        exp.bullets.forEach((b) =>
            w.bullet(typeof b === "string" ? [{ text: b }] : [{ text: `${b.lead}: `, bold: true }, { text: b.text }])
        );
        w.y += 2.5;
    });

    w.section(c.labels.skills);
    c.skills.forEach((s) => w.bullet([{ text: `${s.label}: `, bold: true }, { text: s.value }]));

    w.section(c.labels.projects);
    c.projects.forEach((p) => {
        w.bullet([{ text: `${p.name}: `, bold: true }, { text: p.description }]);
        w.y += 1;
    });

    w.section(c.labels.education);
    c.education.forEach((edu) => {
        w.ensure(LINE_H * 3);
        w.rich([{ text: edu.institution, bold: true }], MARGIN_X, CONTENT_W);
        w.y += 1;
        edu.degrees.forEach((d) => {
            w.rich([{ text: d }], MARGIN_X, CONTENT_W);
            w.y += 1;
        });
        w.y += 2;
    });

    doc.save(c.fileName);
};
