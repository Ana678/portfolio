import { Translations } from "@/i18n/types";

export const pt: Translations = {
    nav: {
        about: "Sobre",
        skills: "Skills",
        portfolio: "Portfólio",
        contact: "Contato",
        downloadPortfolio: "Baixar Portfólio",
        downloadCompact: "Versão compacta",
        downloadFull: "Versão completa",
    },
    hero: {
        title: "Do requisito ao código em produção.",
        subtitle:
            "Desenvolvedora Full Stack (React, React Native, NestJS e TypeScript) com forte bagagem em produto e UX/UI. Construo produtos completos, do protótipo à nuvem.",
        cta: "Ver Projetos",
    },
    about: {
        title: "Minha Trajetória",
        intro:
            "Desenvolvo software desde 2022. No caminho, passei anos atuando entre design e engenharia, e é essa visão de produto que hoje aplico aos sistemas que construo e mantenho em produção.",
        workTitle: "Experiência profissional",
        educationTitle: "Formação",
        inProgress: "em andamento",
        showDetails: "Ver detalhes",
        hideDetails: "Ver menos",
        timeline: [
            {
                year: "2017 - 2021",
                title: "Técnico em Informática",
                institution: "IFRN",
                description:
                    "A base do pensamento estruturado. Primeiros passos em desenvolvimento, lógica de programação e algoritmos.",
                type: "education",
            },
            {
                year: "2022 - 2025",
                title: "Tecnologia da Informação",
                institution: "UFRN",
                description:
                    "Aprofundamento em engenharia de software, arquitetura de sistemas e desenvolvimento com fundamentos sólidos e boas práticas.",
                type: "education",
            },
            {
                year: "2022 - 2026",
                title: "Desenvolvedora & Designer de Produto",
                institution: "Datavence",
                description:
                    "Comecei como desenvolvedora de sistemas web para os setores de compliance e eleitoral e, depois, passei a atuar com foco em produto e UX/UI. Daqui vem a visão de produto que uso nos projetos de hoje.",
                type: "work",
                stack: ["PHP", "JavaScript", "PostgreSQL", "Figma"],
                highlights: [
                    "Desenvolvimento de sistemas web de ponta a ponta, da modelagem do banco ao front-end (PHP, JavaScript, PostgreSQL).",
                    "Engenharia de requisitos e design de dashboards analíticos complexos, fazendo a ponte entre produto e desenvolvimento.",
                ],
                impact: "Base em engenharia e visão de produto",
            },
            {
                year: "2025 - 2026",
                title: "UX/UI Designer",
                institution: "1Gov",
                description:
                    "Projeto soluções tecnológicas de alto impacto para a saúde pública, com foco total na acessibilidade e na eficiência da jornada do paciente.",
                type: "work",
                stack: ["Figma", "Design System", "Acessibilidade"],
                highlights: [
                    "Design de sistemas hospitalares otimizados para reduzir o tempo de triagem e acelerar o atendimento crítico.",
                    "Criação de interfaces inclusivas e cognitivamente amigáveis para profissionais de saúde em ambientes de alta pressão.",
                ],
                impact: "Eficiência e Humanização na Saúde Pública",
            },
            {
                year: "2026 - Atual",
                title: "Desenvolvedora Full Stack Freelance",
                institution: "Tô Aqui Web · Massas São José · Método LG",
                description:
                    "Sou responsável de ponta a ponta (produto, design, desenvolvimento, infraestrutura e manutenção) por três produtos para clientes reais.",
                type: "work",
                stack: ["React Native", "NestJS", "PWA", "Google Cloud Run"],
                highlights: [
                    "Massas São José: PWA de pedidos mobile-first, com mais de 2.300 pedidos processados.",
                    "Tô Aqui Web: marketplace publicado em produção, com app em React Native, API em NestJS, pagamentos e deploy no Google Cloud Run.",
                    "Método LG: plataforma de cursos para concursos policiais, com API em NestJS, três apps React e testes unitários e e2e.",
                ],
                impact: "Produtos completos, do requisito à produção",
            },
            {
                year: "2026 - Atual",
                title: "Desenvolvedora Full Stack",
                institution: "IMD/UFRN · Inova Sistemas Eletrônicos",
                description:
                    "Atuo na nova versão do N-Edit, editor de roteiros para painéis eletrônicos de ônibus, migrando o sistema legado para um monorepo que unifica o ecossistema da Inova.",
                type: "work",
                stack: ["React", "Material UI", "Turborepo", "OAuth", "CI/CD"],
                highlights: [
                    "React, Material UI e Turborepo, com componentes compartilhados, login unificado (OAuth) e CI/CD por ambiente.",
                    "Documentação técnica com ADRs, issues padronizadas e fluxo de revisão de código.",
                ],
                impact: "Modernização de sistema legado",
            },
            {
                year: "2026 - Atual",
                title: "Engenharia de Software",
                institution: "UFRN - 2º Ciclo",
                description:
                    "Especialização em arquiteturas complexas e padrões de projeto, consolidando a visão de ponta a ponta do ciclo de vida do software.",
                type: "education",
            },
        ],
    },
    bento: {
        active: {
            title: "Além do Código",
            description:
                "Acredito que profissionais criativos e analíticos precisam de repertório diverso. Sou movida pelo esporte (corrida, academia e bike) e busco o equilíbrio mental na natureza e no contato com os animais. Exercito minha criatividade de forma analógica com artesanato, macramê e crochê. Eventos de tecnologia, viagens e fotografia expandem minha visão de mundo, refletindo diretamente na forma empática como construo produtos digitais.",
        },
        tech: {
            title: "Hard Skills",
            subtitle: "Clique em qualquer tecnologia para entender no que ela é usada.",
            categories: [
                {
                    name: "Front-end & Visual",
                    description: "Tecnologias focadas em interface, interação e performance visual para entregar experiências rápidas e intuitivas.",
                    skills: [
                        { name: "JavaScript", explanation: "É a linguagem que dá vida aos sites — botões que respondem, animações, formulários inteligentes." },
                        { name: "TypeScript", explanation: "Versão mais segura do JavaScript: ajuda a evitar erros antes do site ir para o ar, deixando tudo mais confiável." },
                        { name: "React", explanation: "Ferramenta para construir interfaces modernas e interativas — quase todos os sites que você usa hoje são feitos com ela." },
                        { name: "React Native", explanation: "Permite criar aplicativos para Android e iPhone usando React, com um único código para as duas plataformas." },
                        { name: "Expo", explanation: "Kit que acelera o desenvolvimento de apps em React Native: testar no celular na hora, publicar nas lojas e atualizar sem complicação." },
                        { name: "Next.js", explanation: "Versão turbinada do React: deixa sites mais rápidos e ajuda a aparecer melhor no Google." },
                        { name: "Tailwind CSS", explanation: "Forma rápida e elegante de deixar sites bonitos, sem precisar escrever montanhas de código de estilo." },
                        { name: "Material UI", explanation: "Biblioteca de componentes prontos (botões, tabelas, formulários) que mantém a interface consistente e acelera o desenvolvimento." },
                        { name: "TanStack Query", explanation: "Cuida de buscar, guardar e atualizar os dados que vêm do servidor, deixando as telas rápidas e sempre sincronizadas." },
                        { name: "PWA", explanation: "Site que funciona como aplicativo: pode ser instalado no celular, abre rápido e continua útil mesmo com internet fraca." },
                    ],
                },
                {
                    name: "Design",
                    description: "Ferramentas e práticas que uso para projetar jornadas claras, validar ideias e melhorar a experiência de ponta a ponta.",
                    skills: [
                        { name: "Figma", explanation: "Onde desenho as telas antes de programar. Permite criar e testar o design com toda a equipe." },
                        { name: "FigJam", explanation: "Quadro colaborativo para mapear ideias, fluxos e jornadas junto com a equipe." },
                        { name: "Design System", explanation: "Conjunto de componentes, cores e regras que mantém todas as telas de um produto coerentes e faz a equipe construir mais rápido." },
                        { name: "Prototipação", explanation: "Criar versões navegáveis das telas para testar a ideia com pessoas reais antes de investir em código." },
                        { name: "Pesquisa & testes de usabilidade", explanation: "Conversar e observar quem usa o produto para descobrir o que funciona, o que confunde e o que precisa mudar." },
                        { name: "Acessibilidade (WCAG)", explanation: "Garantir que qualquer pessoa consiga usar o sistema, inclusive quem usa leitor de tela, teclado ou tem baixa visão." },
                    ],
                },
                {
                    name: "Back-end",
                    description: "Base técnica para regras de negócio e integrações, garantindo sistemas estáveis, escaláveis e seguros.",
                    skills: [
                        { name: "Java", explanation: "Linguagem robusta usada em sistemas grandes (bancos, governos). Conhecida por ser estável e segura." },
                        { name: "Spring Boot", explanation: "Base para criar servidores em Java rapidamente, já com o essencial configurado: segurança, banco de dados e APIs." },
                        { name: "Spring Cloud", explanation: "Conjunto de ferramentas em Java para construir sistemas grandes divididos em pequenas partes que conversam entre si." },
                        { name: "Node.js", explanation: "Permite usar JavaScript no servidor, ou seja, no 'cérebro' que processa as informações do site." },
                        { name: "NestJS", explanation: "Estrutura organizada para criar a parte 'invisível' dos sistemas (servidores), garantindo que tudo funcione bem por trás." },
                        { name: "Python", explanation: "Linguagem simples e versátil, ótima para automatizar tarefas, analisar dados e construir IA." },
                        { name: "API REST", explanation: "É a 'ponte' que permite que diferentes sistemas troquem informações entre si — como um garçom levando pedidos." },
                        { name: "OpenAPI / Swagger", explanation: "Documentação viva da API: mostra tudo o que o sistema oferece e permite testar cada chamada direto no navegador." },
                        { name: "OAuth & autenticação", explanation: "Login seguro e controle de quem pode acessar o quê, inclusive entrar com contas como Google ou da própria instituição." },
                        { name: "Prisma", explanation: "Ferramenta que conecta o servidor ao banco de dados de forma segura e organizada, controlando cada mudança na estrutura dos dados." },
                    ],
                },
                {
                    name: "Dados & Infra",
                    description: "Onde os dados moram e como o sistema chega com segurança até a nuvem, testado e publicado de forma automática.",
                    skills: [
                        { name: "PostgreSQL", explanation: "Banco de dados poderoso e confiável, usado quando os dados precisam ser bem estruturados (ex: cadastros, transações)." },
                        { name: "MySQL", explanation: "Banco de dados relacional muito popular, presente em boa parte dos sistemas e sites da web." },
                        { name: "MongoDB", explanation: "Banco de dados flexível, ideal para guardar informações que mudam de formato com frequência." },
                        { name: "Firebase", explanation: "Serviços prontos do Google para login, banco de dados em tempo real e notificações, ótimos para tirar um app do papel rápido." },
                        { name: "Docker", explanation: "Empacota o sistema para que ele rode igual em qualquer lugar — do meu computador até a nuvem." },
                        { name: "Google Cloud (Cloud Run)", explanation: "Nuvem onde coloco sistemas no ar: eles escalam sozinhos conforme o número de acessos, sem eu gerenciar servidores." },
                        { name: "CI/CD", explanation: "Esteira automática que testa e publica o sistema a cada mudança, sem processos manuais." },
                        { name: "GitHub Actions", explanation: "Onde monto essa esteira: a cada alteração no código, o GitHub roda os testes e publica a nova versão sozinho." },
                        { name: "Turborepo / monorepo", explanation: "Vários projetos (site, app, servidor) num só repositório, compartilhando código e com builds rápidos." },
                        { name: "Testes automatizados (Vitest, e2e)", explanation: "Códigos que verificam se o sistema continua funcionando a cada alteração — das peças isoladas ao fluxo completo do usuário —, evitando que erros cheguem a quem usa." },
                    ],
                },
                {
                    name: "Organização & Metodologia",
                    description: "Ferramentas e práticas que aplico para manter o foco, a produtividade e a qualidade do trabalho em equipe, mesmo em projetos complexos.",
                    skills: [
                        { name: "Scrum", explanation: "Metodologia ágil que divide o trabalho em ciclos curtos (sprints), com entregas frequentes e ajustes constantes junto com a equipe." },
                        { name: "Kanban", explanation: "Método visual simples para organizar tarefas e o fluxo de trabalho, garantindo que as coisas sejam feitas na hora certa, sem sobrecarregar a equipe." },
                        { name: "Git", explanation: "Sistema de controle de versão que permite gerenciar alterações no código e trabalhar em equipe de forma organizada." },
                        { name: "ADRs", explanation: "Registros curtos de cada decisão técnica importante: o que foi decidido, por quê e quais alternativas ficaram de fora." },
                    ],
                },
            ],
        },
        ai: {
            title: "IA Estratégica",
            description:
                "Utilizo a Inteligência Artificial como aceleradora de produtividade técnica, liberando meu tempo para focar no que é insubstituível: estratégia de negócio, empatia no UX e inovação.",
        },
        soft: {
            title: "Design de Impacto",
            description:
                "Crio interfaces que respeitam a carga cognitiva do usuário. Para mim, o bom design é aquele que resolve problemas silenciosamente, transformando complexidade em fluidez.",
        },
    },
    portfolio: {
        title: "Projetos em Destaque",
        subtitle:
            "Cases que demonstram a intersecção entre arquitetura de software eficiente e design centrado no usuário.",
        viewProject: "Detalhes do Projeto",
        demo: "Ver Demo",
        code: "Repositório",
        figma: "Design",
        livesite: "Acessar Site",
        close: "Fechar",
        overview: "Visão Geral",
        role: "Meu Papel",
        results: "Resultados",
        techStack: "Stack Técnica",
        links: "Links do Projeto",
        modal: {
            problem: "O Problema",
            solution: "A Solução",
            technologies: "Tecnologias",
            results: "Resultados",
            artifacts: "Artefatos",
            downloadArtifact: "Baixar artefato",
            gallery: "Galeria",
            close: "Fechar",
            previous: "Anterior",
            next: "Próximo",
        },
        projects: [
            {
                title: "N-Edit - Editor de Painéis Eletrônicos",
                description:
                    "Nova versão do editor de roteiros e mensagens para painéis eletrônicos de ônibus da Inova Sistemas Eletrônicos, desenvolvida em parceria com o Instituto Metrópole Digital (IMD/UFRN).",
                tags: ["React", "Material UI", "Turborepo"],
                imgs: ["assets/img/nedit.png"],
                hasDemo: false,
                hasCode: false,
                hasFigma: false,
                problem:
                    "O N-Edit, usado por empresas de transporte para criar os projetos, roteiros e mensagens exibidos nos painéis eletrônicos dos ônibus, era uma aplicação legada e isolada, com stack e padrões próprios. Isso dificultava a manutenção, a evolução do produto e a integração com os demais sistemas da Inova, como o N-Frota, que consome os roteiros gerados no editor.",

                solution:
                    "Em parceria com o Instituto Metrópole Digital (IMD/UFRN), atuo na construção da nova versão do N-Edit dentro de um monorepo que unifica o ecossistema de aplicações da Inova. O trabalho envolve portar as funcionalidades do legado — gestão de projetos e roteiros, editor de mensagens com modos de desenho e simulação do painel, importação e exportação (XML e XLSX) e envio ao N-Frota — para React e Material UI, reaproveitando componentes compartilhados, login unificado e pipelines de CI/CD.",

                results: [
                    "Integração do N-Edit ao ecossistema da Inova, com tema, componentes e autenticação compartilhados entre as aplicações",
                    "Base de código mais fácil de manter: uma alteração em um componente compartilhado se reflete em todas as aplicações",
                    "Processo de desenvolvimento documentado com ADRs, issues padronizadas e deploy por ambiente",
                ],
                artifacts: [],
            },
            {
                title: "Tô Aqui Web - Marketplace de Serviços Locais",
                description:
                    "Marketplace de serviços locais, publicado em produção, que idealizei e construí de ponta a ponta — da estruturação da ideia e do design ao app mobile, API, painel administrativo e infraestrutura em nuvem.",
                tags: ["React Native", "NestJS", "PostgreSQL", "Docker", "Google Cloud"],
                imgs: ["assets/img/toaqui.png"],
                hasDemo: false,
                hasCode: false,
                hasFigma: false,
                problem:
                    "Encontrar profissionais de confiança para serviços do dia a dia — como eletricistas, diaristas e pintores — ainda depende muito de indicação boca a boca. Do outro lado, prestadores autônomos têm dificuldade de ser encontrados e de captar novos clientes de forma previsível.",

                solution:
                    "Conduzi o projeto de ponta a ponta. Na concepção, estruturei a ideia e o modelo de negócio, levantei os requisitos, escrevi os termos de uso e a política de privacidade e organizei o roadmap em seis sprints — fundação, descoberta, pedidos, monetização, anúncios e notificações, testes e lançamento. Depois, prototipei e desenhei as telas, validando os fluxos de cliente e de prestador antes de codar. Na construção, desenvolvi o app mobile em React Native (Expo), com busca por categoria e localização, pedidos, avaliações e compra de créditos para acessar leads; a API em NestJS com Prisma e PostgreSQL, com autenticação JWT, pagamentos via Mercado Pago com webhooks idempotentes e envio de documentos para verificação de prestadores (KYC) no Cloudflare R2; e o painel administrativo em React, para verificar prestadores e gerenciar categorias, cupons, financeiro e preço dos leads. Por fim, montei a infraestrutura: imagem Docker multi-stage, CI/CD no GitHub Actions — que roda os testes, aplica as migrations e publica a API automaticamente no Google Cloud Run, com Artifact Registry, Secret Manager e banco PostgreSQL gerenciado na Neon — e o painel publicado no Cloudflare Workers.",

                results: [
                    "Produto completo construído de ponta a ponta: concepção, design, app mobile, API, painel administrativo e infraestrutura",
                    "Pipeline de CI/CD que testa, aplica migrations e publica a API automaticamente a cada push",
                    "Pagamentos resilientes, com uma estratégia de tolerância a falhas no gateway baseada em retry, idempotência e alertas por log estruturado",
                    "Modelo de monetização por créditos e leads, com preços configuráveis pelo administrador",
                ],
                artifacts: [],
            },
            {
                title: "Massas São José - Sistema de Pedidos",
                description:
                    "PWA de gestão de pedidos, clientes e logística para um negócio de massas artesanais, publicado e mantido por mim. Já processou mais de 2.300 pedidos.",
                tags: ["React", "PWA", "Node.js", "PostgreSQL"],
                imgs: ["assets/img/massas/massas.jpg"],
                hasDemo: false,
                hasCode: false,
                hasFigma: false,
                problem:
                    "Com a demanda crescendo, o negócio precisava de uma forma organizada e rápida de registrar pedidos, controlar a produção e as entregas e manter o histórico de clientes, tudo isso direto do celular, no ritmo do dia a dia.",
                solution:
                    "Projetei e desenvolvi um PWA full stack pensado primeiro para o celular, onde os pedidos realmente acontecem: fluxos curtos, botões grandes e poucas etapas para registrar e acompanhar cada pedido. O sistema centraliza pedidos, clientes e logística de entrega, com API em Node.js e banco PostgreSQL. Cuido também da publicação e da manutenção contínua.",
                results: [
                    "Mais de 2.300 pedidos processados pelo sistema",
                    "Rotas de venda, produção, caixa e dashboard financeiro com exportação em PDF, tudo no mesmo app",
                    "Experiência mobile-first: o dia a dia do negócio acontece pelo celular, sem precisar de computador",
                ],
                artifacts: [],
            },
            {
                title: "Método LG - Plataforma de Cursos",
                description:
                    "Plataforma de cursos preparatórios para concursos policiais, com área do aluno, landing page com carrinho e painel administrativo, sob minha responsabilidade de ponta a ponta.",
                tags: ["React", "NestJS", "Prisma", "PostgreSQL", "Vitest"],
                imgs: ["assets/img/metodolg/inicio.jpg", "assets/img/metodolg/prova.jpg"],
                hasDemo: false,
                hasCode: false,
                hasFigma: false,
                problem:
                    "O curso precisava de uma plataforma própria para vender e entregar o conteúdo, acompanhar o desempenho dos alunos e liberar os módulos de forma progressiva, sem depender de ferramentas genéricas que não atendiam o método de ensino.",
                solution:
                    "Desenvolvi a API em NestJS com Prisma e PostgreSQL, organizada em módulos de domínio: cursos e conteúdo, banco de questões, provas por módulo com nota mínima, desempenho do aluno, pedidos, avisos e permissões por perfil. A autenticação usa sessão em cookie HttpOnly, senhas com Argon2, login Google e limite de requisições, e o upload de mídia usa URLs pré-assinadas S3. O front-end é um monorepo com três apps React (aluno, landing e admin) usando TanStack Router e Query, com cliente tipado gerado a partir do contrato OpenAPI da API.",
                results: [
                    "Trilha de aprendizado com liberação progressiva: o aluno avança de módulo ao ser aprovado na prova",
                    "Contrato único entre front e back: o cliente da API é gerado a partir do OpenAPI, evitando divergências",
                    "Qualidade garantida por testes unitários e e2e (Vitest) contra um banco de testes isolado",
                ],
                artifacts: [],
            },
            {
                title: "CASI - Saúde Geriátrica Integrada",
                description:
                    "Sistema de gestão clínica e agendamento focado no público da terceira idade, priorizando acessibilidade e clareza visual.",
                tags: ["UX/UI", "Arquitetura de Informação"],
                imgs: ["assets/img/casi/casi_01.png", "assets/img/casi/casi_02.png", "assets/img/casi/casi_03.png"],
                hasDemo: false,
                hasCode: false,
                hasFigma: true,
                figma:
                    "https://www.figma.com/design/4OzMQZoTSOCXxx3RZuV6Mk/Projeto-PIU?node-id=3-2&t=xtqB6TjZNr99ouze-1",
                problem:
                    "Pacientes idosos e profissionais de saúde enfrentam dificuldades com sistemas clínicos complexos e pouco acessíveis, o que gera confusão, aumenta o tempo de atendimento e compromete a qualidade do cuidado.",

                solution:
                    "Projetei um sistema de gestão clínica e agendamento voltado para o público geriátrico, priorizando acessibilidade, clareza e facilidade de uso. A interface foi construída com foco em hierarquia visual, tipografia legível e fluxos simplificados, atendendo tanto pacientes quanto profissionais de saúde.",

                results: [
                    "Melhoria na usabilidade para usuários idosos por meio de uma interface acessível e intuitiva",
                    "Redução de fricção nos fluxos de agendamento e gestão de pacientes",
                    "Aumento da eficiência no atendimento com interações mais rápidas e claras",
                ],
            },
            {
                title: "TourAi",
                description:
                    "Plataforma inteligente que utiliza IA generativa para arquitetar roteiros de viagem hiper-personalizados e automatizados.",
                tags: ["React", "Next", "Spring Boot", "PostgreSQL"],
                imgs: ["assets/img/tourai.png"],
                hasDemo: false,
                hasCode: true,
                hasFigma: false,
                code: "https://github.com/Ana678/tourai-frontend",
                problem:
                    "Planejar viagens personalizadas exige tempo, pesquisa em múltiplas plataformas e organização manual de informações, o que gera frustração e baixa eficiência para o usuário.",

                solution:
                    "Desenvolvi uma plataforma que utiliza IA generativa para criar roteiros de viagem personalizados em poucos segundos, considerando preferências, orçamento e tempo disponível. A interface foi projetada para ser simples e orientada à tomada de decisão, com sugestões dinâmicas e organização automática do itinerário.",

                results: [
                    "Redução significativa do tempo de planejamento de viagens (de horas para minutos)",
                    "Melhora na experiência do usuário com fluxos simplificados e centralização de informações",
                    "Arquitetura escalável preparada para integração com APIs externas de turismo",
                ],
                artifacts: [],
            },
            {
                title: "SAPSSense - Apoio Clínico em UTI",
                description:
                    "Sistema de apoio à decisão médica que integra Inteligência Artificial ao modelo SAPS III para predição precisa de mortalidade em UTIs.",
                tags: ["Flask", "Python", "CSS", "IA / Machine Learning"],
                imgs: ["assets/img/saps.png"],
                hasDemo: false,
                hasCode: true,
                hasFigma: true,
                figma:
                    "https://www.figma.com/design/VXcliMY0EYshQI6vEmK57M/SAPSENSE?node-id=3-3&t=aJGttdO2EeS82YkB-1",
                problem:
                    "Profissionais de UTI precisam tomar decisões rápidas baseadas em múltiplos dados clínicos, mas ferramentas existentes são complexas, pouco intuitivas e não oferecem suporte preditivo eficiente.",

                solution:
                    "Projetei e desenvolvi um sistema de apoio à decisão que integra o modelo SAPS III com inteligência artificial, oferecendo predições de risco de mortalidade de forma clara e visual. Foquei em uma interface acessível, com leitura rápida e priorização das informações críticas.",

                results: [
                    "Facilitação da tomada de decisão clínica com visualização clara de indicadores críticos",
                    "Redução da carga cognitiva dos profissionais de saúde em ambientes de alta pressão",
                    "Protótipo validado com foco em usabilidade e aplicabilidade em cenários reais",
                ],
                artifacts: [],
            },
            {
                title: "CookUP",
                description:
                    "Aplicação interativa de culinária que combina o compartilhamento de receitas com mecânicas de rede social e gamificação.",
                tags: ["Flutter", "Dart", "Firebase", "UI/UX"],
                imgs: ["assets/img/cookup.png"],
                hasDemo: false,
                hasCode: true,
                hasFigma: true,
                figma:
                    "https://www.figma.com/design/8Bzu2fRaY875TwtBhIjfC6/COOKUP?node-id=0-1&t=Z15QQ84Dt9sx0wd6-1",
                problem:
                    "Usuários interessados em culinária encontram dificuldade em organizar receitas, compartilhar experiências e manter engajamento em plataformas tradicionais pouco interativas.",

                solution:
                    "Desenvolvi uma aplicação mobile que combina receitas com elementos de rede social e gamificação, incentivando o engajamento contínuo. Criei fluxos simples para publicação, interação e descoberta de conteúdo, além de um sistema de recompensas para estimular o uso.",

                results: [
                    "Aumento do engajamento através de mecânicas de gamificação",
                    "Experiência social mais interativa comparada a apps tradicionais de receitas",
                    "Base sólida para expansão com funcionalidades como ranking e desafios culinários",
                ],
                artifacts: [],
            },
            {
                title: "RestoWeb",
                description:
                    "Plataforma Full Stack para gestão de restaurantes, otimizando o fluxo de informações em tempo real entre o salão de atendimento e a cozinha.",
                tags: ["React", "Tailwind", "Node.js", "MySQL"],
                imgs: ["assets/img/restoweb.png"],
                hasDemo: false,
                hasCode: true,
                hasFigma: true,
                figma:
                    "https://www.figma.com/design/m2KAdIx6IHbCBP7Echxezy/RestoWeb?node-id=203-2&t=Tf2MeM77rgzqXluk-1",
                problem:
                    "Restaurantes enfrentam falhas de comunicação entre salão e cozinha, causando atrasos, erros em pedidos e perda de eficiência operacional.",

                solution:
                    "Criei uma plataforma full stack que conecta em tempo real o atendimento e a cozinha, com atualização automática de pedidos e status. A interface foi pensada para ser rápida, intuitiva e utilizável em ambientes de alta demanda.",

                results: [
                    "Redução de erros em pedidos devido à comunicação centralizada",
                    "Melhoria no tempo de resposta entre atendimento e cozinha",
                    "Sistema preparado para escalar com múltiplos usuários simultâneos",
                ],
                artifacts: [],
            },
        ],
    },
    contact: {
        title: "Vamos construir o próximo passo?",
        subtitle:
            "Estou disponível para novos desafios. Escolha seu canal preferido e vamos conversar sobre como posso agregar ao seu time.",
        email: "E-mail",
        whatsapp: "WhatsApp",
    },
};
