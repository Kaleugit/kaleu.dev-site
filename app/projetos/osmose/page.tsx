"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { useT } from "../../components/LanguageProvider";

const dict = {
  pt: {
    back: "← Projetos",
    title: "OSmose",
    intro: "Plataforma SaaS multi-tenant em que o órgão contratante e a agência contratada gerenciam juntos as demandas de um contrato: da Comunicação de Serviço à assinatura, à entrega e ao faturamento. Hoje atende a Câmara Municipal de São Paulo e a agência Muganga.",
    privateNote: "sistema fechado e privado · sem demo pública",
    contextTitle: "O Contexto e o Problema",
    contextP1: "Num contrato de comunicação entre a Câmara Municipal de São Paulo e a agência Muganga, cada entrega começa numa Comunicação de Serviço (CS), passa por validação, coleta de assinaturas, Relatório de Atendimento (RA) e só então vira faturamento. Esse fluxo já rodava num sistema interno da agência, mas preso a um único cliente: um segundo contrato exigiria um segundo sistema.",
    contextP2: "O OSmose reconstrói esse fluxo como plataforma. Cada par contratante + contratado vive num tenant isolado, com seus membros, papéis e histórico, e a mesma organização pode participar de vários tenants sem que um enxergue o outro.",
    solutionTitle: "A Solução",
    solutionP1: "Os dois lados trabalham na mesma tela. O contratante pede, acompanha e assina; o contratado redige, executa, entrega e fatura. Cada membro herda o lado da sua organização e tem um papel com permissões fixas, e tudo o que alguém faz, inclusive o superadmin da operadora, entra numa trilha de auditoria imutável.",
    solutionP2: "A IA entra pelo caminho de cada pessoa, não do servidor: o OSmose expõe um servidor MCP para que cada um use a própria IA (Claude, ChatGPT, terminal ou WhatsApp) com o papel que tem no tenant, e as tarefas pesadas rodam no computador do membro, com a assinatura de IA dele. O servidor fica leve.",
    featuresTitle: "Funcionalidades",
    features: [
      {
        title: "Comunicação de Serviço com IA",
        desc: "A CS nasce de uma conversa com a IA, de um arquivo Word ou copiando seções de uma CS anterior, com pesquisa e base de conhecimento do contrato. Ao finalizar, sai em DOCX.",
      },
      {
        title: "Validação antes da assinatura",
        desc: "A IA confere a CS contra as regras do contrato e devolve o veredito (aprovada, com ressalvas ou reprovada) com o que falta corrigir, e o histórico mostra o que mudou de uma validação para a outra.",
      },
      {
        title: "Assinaturas e RA",
        desc: "Quem assina recebe um e-mail e assina na própria plataforma. O Relatório de Atendimento inicial e os complementares numerados seguem o mesmo fluxo de envio, aceite ou recusa pelo contratante.",
      },
      {
        title: "Demandas, evolução e faturamento",
        desc: "Board de demandas em tabela ou kanban, com travas e próximos passos; painel de evolução dos serviços com prazo, estágio e responsável; e montagem dos pacotes de faturamento a partir das CSs concluídas.",
      },
      {
        title: "Notificações e conexões",
        desc: "Sino de notificações, e-mails com trava de envio por ambiente e uma tela única para conectar a IA de cada pessoa: Claude, ChatGPT, terminal e WhatsApp.",
      },
    ],
    techTitle: "Destaques Técnicos",
    techP1: "A regra que guia a arquitetura é que vazamento entre tenants e trilha adulterável não são riscos aceitáveis: são requisitos absolutos, e a proteção fica no banco, não na boa vontade do código.",
    highlights: [
      {
        title: "Isolamento no Postgres",
        desc: "Toda tabela de negócio tem tenant_id e Row-Level Security com FORCE ROW LEVEL SECURITY. O código de feature só chega ao banco por uma transação que fixa o tenant, com papéis de banco separados para a web, a autenticação e os jobs. Mesmo uma consulta esquecida sem filtro não atravessa tenants.",
      },
      {
        title: "Superadmin com segundo fator",
        desc: "Login por e-mail e senha com Better Auth. A conta da operadora só ganha poder com o código do app autenticador, e ações sensíveis (consultar a trilha, convidar superadmin) pedem o código de novo na hora, válido por 5 minutos.",
      },
      {
        title: "MCP e worker local",
        desc: "Um servidor MCP lê e escreve em nome da pessoa, com as mesmas permissões dela. O osmose-worker, instalado no computador do membro, reivindica jobs por pull com lease renovado, roda o Claude Code numa pasta temporária isolada e nunca expõe a chave em saída, argumento ou log.",
      },
      {
        title: "Monorepo com fronteiras",
        desc: "pnpm + Turborepo com apps, pacotes e módulos de negócio. Cada módulo nasce de um gabarito gerado por comando, e o dependency-cruiser barra importações que cruzem as fronteiras definidas.",
      },
      {
        title: "Infra como código",
        desc: "Produção na Linode (Akamai Cloud) com Terraform, Docker Compose, Caddy e Postgres puro, observabilidade com Grafana Alloy, backup e restore testados e um vigia que avisa por WhatsApp quando um container cai.",
      },
      {
        title: "Decisões documentadas",
        desc: "O projeto é guiado por specs com requisitos numerados e por ADRs. Glossário próprio fixa a linguagem do domínio (tenant, lado, papel, CS, RA) para que código, telas e conversa falem a mesma coisa.",
      },
    ],
    numbersTitle: "Números",
    numbers: [
      { label: "ADRs", value: "87" },
      { label: "Specs", value: "27" },
      { label: "Arquivos de teste", value: "650+" },
      { label: "Commits desde out/2026", value: "1.800+" },
    ],
  },
  en: {
    back: "← Projects",
    title: "OSmose",
    intro: "Multi-tenant SaaS platform where the contracting public body and the contracted agency manage a contract's requests together: from the Service Order to signature, delivery and billing. It currently serves the São Paulo City Council and the Muganga agency.",
    privateNote: "closed, private system · no public demo",
    contextTitle: "Context and Problem",
    contextP1: "In a communications contract between the São Paulo City Council and the Muganga agency, every delivery starts as a Service Order (CS), goes through validation, signature collection and a Service Report (RA), and only then becomes billing. That flow already ran on an internal agency system, but tied to a single client: a second contract would have required a second system.",
    contextP2: "OSmose rebuilds that flow as a platform. Each contracting + contracted pair lives in an isolated tenant, with its own members, roles and history, and the same organization can take part in several tenants without one seeing the other.",
    solutionTitle: "The Solution",
    solutionP1: "Both sides work on the same screen. The contracting side requests, tracks and signs; the contracted side drafts, executes, delivers and bills. Each member inherits their organization's side and has a role with fixed permissions, and everything anyone does, including the operator's superadmin, goes into an immutable audit trail.",
    solutionP2: "AI comes in through each person, not through the server: OSmose exposes an MCP server so everyone can use their own AI (Claude, ChatGPT, terminal or WhatsApp) with the role they hold in the tenant, and heavy tasks run on the member's own computer, on their own AI subscription. The server stays light.",
    featuresTitle: "Features",
    features: [
      {
        title: "AI-assisted Service Orders",
        desc: "A CS is born from a conversation with the AI, from a Word file or by copying sections of a previous CS, with research and the contract's knowledge base. When finished, it exports to DOCX.",
      },
      {
        title: "Validation before signature",
        desc: "The AI checks the CS against the contract rules and returns a verdict (approved, approved with remarks or rejected) with what still needs fixing, and the history shows what changed from one validation to the next.",
      },
      {
        title: "Signatures and RA",
        desc: "Signers receive an e-mail and sign inside the platform. The initial Service Report and the numbered complementary ones follow the same flow of sending, acceptance or refusal by the contracting side.",
      },
      {
        title: "Requests, progress and billing",
        desc: "Request board as table or kanban, with blockers and next steps; a service progress panel with deadline, stage and owner; and billing packages assembled from completed Service Orders.",
      },
      {
        title: "Notifications and connections",
        desc: "Notification bell, e-mails with a per-environment send lock and a single screen to connect each person's AI: Claude, ChatGPT, terminal and WhatsApp.",
      },
    ],
    techTitle: "Technical Highlights",
    techP1: "The rule behind the architecture is that cross-tenant leaks and a tamperable trail are not acceptable risks: they are absolute requirements, and the protection lives in the database, not in the code's good intentions.",
    highlights: [
      {
        title: "Isolation in Postgres",
        desc: "Every business table has a tenant_id and Row-Level Security with FORCE ROW LEVEL SECURITY. Feature code reaches the database only through a transaction that pins the tenant, with separate database roles for the web app, authentication and jobs. Even a query that forgets its filter cannot cross tenants.",
      },
      {
        title: "Superadmin with a second factor",
        desc: "E-mail and password login with Better Auth. The operator's account only gains power with the authenticator app code, and sensitive actions (reading the trail, inviting a superadmin) ask for the code again on the spot, valid for 5 minutes.",
      },
      {
        title: "MCP and a local worker",
        desc: "An MCP server reads and writes on the person's behalf, with their exact permissions. The osmose-worker, installed on the member's computer, claims jobs by pull with a renewed lease, runs Claude Code in an isolated temporary folder and never exposes its key in output, arguments or logs.",
      },
      {
        title: "Monorepo with boundaries",
        desc: "pnpm + Turborepo with apps, packages and business modules. Each module is generated from a template by a command, and dependency-cruiser blocks imports that cross the defined boundaries.",
      },
      {
        title: "Infrastructure as code",
        desc: "Production on Linode (Akamai Cloud) with Terraform, Docker Compose, Caddy and plain Postgres, observability with Grafana Alloy, tested backup and restore, and a watchdog that alerts over WhatsApp when a container goes down.",
      },
      {
        title: "Documented decisions",
        desc: "The project is driven by specs with numbered requirements and by ADRs. A domain glossary pins the language (tenant, side, role, CS, RA) so code, screens and conversation all mean the same thing.",
      },
    ],
    numbersTitle: "Numbers",
    numbers: [
      { label: "ADRs", value: "87" },
      { label: "Specs", value: "27" },
      { label: "Test files", value: "650+" },
      { label: "Commits since Oct 2026", value: "1,800+" },
    ],
  },
};

const images = [
  { src: "/osmose-1.png", alt: "OSmose - painel inicial com demandas, validações e CSs" },
  { src: "/osmose-2.png", alt: "OSmose - board de demandas com travas e próximos passos" },
  { src: "/osmose-3.png", alt: "OSmose - validações das CSs com veredito e histórico" },
  { src: "/osmose-4.png", alt: "OSmose - Relatórios de Atendimento iniciais e complementares" },
  { src: "/osmose-5.png", alt: "OSmose - evolução dos serviços por CS" },
];

function Carousel() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? images.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === images.length - 1 ? 0 : c + 1));

  const touchStart = useRef<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStart.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStart.current;
    touchStart.current = null;
    if (Math.abs(dx) > 45) (dx < 0 ? next : prev)();
  };


  return (
    <div style={{ marginBottom: "4rem" }}>
      <div onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} style={{
        position: "relative",
        touchAction: "pan-y",
        width: "100%",
        aspectRatio: "16/9",
        background: "var(--surface)",
        borderRadius: "0.5rem",
        overflow: "hidden",
        border: "1px solid var(--border)",
      }}>
        <Image
          src={images[current].src}
          alt={images[current].alt}
          fill
          style={{ objectFit: "contain" }}
          priority={current === 0}
        />
        <button
          onClick={prev}
          className="carousel-nav" aria-label="Imagem anterior"
          style={{
            position: "absolute",
            left: "1rem",
            top: "50%",
            transform: "translateY(-50%)",
            background: "rgba(9,9,11,0.7)",
            border: "1px solid var(--border)",
            borderRadius: "0.375rem",
            color: "var(--text)",
            padding: "0.5rem 0.75rem",
            cursor: "pointer",
            fontSize: "1rem",
            lineHeight: 1,
          }}
        >
          ←
        </button>
        <button
          onClick={next}
          className="carousel-nav" aria-label="Próxima imagem"
          style={{
            position: "absolute",
            right: "1rem",
            top: "50%",
            transform: "translateY(-50%)",
            background: "rgba(9,9,11,0.7)",
            border: "1px solid var(--border)",
            borderRadius: "0.375rem",
            color: "var(--text)",
            padding: "0.5rem 0.75rem",
            cursor: "pointer",
            fontSize: "1rem",
            lineHeight: 1,
          }}
        >
          →
        </button>
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem", marginTop: "1rem" }}>
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className="carousel-dot" aria-label={`Ir para imagem ${i + 1}`}
            style={{
              width: "0.5rem",
              height: "0.5rem",
              borderRadius: "50%",
              border: "none",
              background: i === current ? "var(--text)" : "var(--border)",
              cursor: "pointer",
              padding: 0,
              transition: "background 0.15s ease",
            }}
          />
        ))}
      </div>
    </div>
  );
}

const TAGS = ["Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Row-Level Security", "Drizzle ORM", "Better Auth", "MCP", "Claude Code", "Tailwind CSS", "Turborepo", "Docker", "Caddy", "Terraform", "Linode"];

function Rows({ items }: { items: { title: string; desc: string }[] }) {
  return (
    <div style={{ marginTop: "1.5rem", display: "flex", flexDirection: "column", gap: 0, borderTop: "1px solid var(--border)" }}>
      {items.map((item) => (
        <div key={item.title} className="detail-row">
          <p className="detail-row-title">{item.title}</p>
          <p className="detail-row-desc">{item.desc}</p>
        </div>
      ))}
    </div>
  );
}

export default function Osmose() {
  const t = useT(dict);

  return (
    <section className="detail-section">
      <div className="detail-container" style={{ maxWidth: "56rem", margin: "0 auto", width: "100%" }}>

        {/* Voltar */}
        <Link href="/projetos" className="detail-back" style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
          fontSize: "0.875rem",
          color: "var(--muted)",
          textDecoration: "none",
          marginBottom: "3rem",
          transition: "color 0.15s ease",
        }}
          onMouseEnter={e => (e.currentTarget.style.color = "var(--text)")}
          onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}
        >
          {t.back}
        </Link>

        {/* Cabeçalho */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: "2rem",
          marginBottom: "1.5rem",
          flexWrap: "wrap",
        }}>
          <div>
            <h1 style={{
              fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
              fontWeight: 600,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "var(--text)",
              marginBottom: "0.75rem",
            }}>
              {t.title}
            </h1>
            <p style={{
              fontSize: "1rem",
              color: "var(--muted)",
              lineHeight: 1.65,
              maxWidth: "36rem",
            }}>
              {t.intro}
            </p>
          </div>
          <span style={{
            fontSize: "0.75rem",
            fontFamily: "var(--font-geist-mono)",
            color: "var(--muted)",
            flexShrink: 0,
            paddingTop: "0.5rem",
          }}>
            2026
          </span>
        </div>

        {/* Aviso + Stack (sistema fechado: sem link ao vivo nem repositório) */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          marginBottom: "3rem",
          flexWrap: "wrap",
        }}>
          <span style={{
            fontSize: "0.72rem",
            fontFamily: "var(--font-geist-mono)",
            color: "var(--muted)",
            border: "1px solid var(--border)",
            borderRadius: "0.375rem",
            padding: "0.35rem 0.6rem",
          }}>
            {t.privateNote}
          </span>
          <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
            {TAGS.map((tag) => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>
        </div>

        {/* Carrossel */}
        <div className="detail-media"><Carousel /></div>

        {/* Conteúdo */}
        <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>

          <div>
            <h2 style={headingStyle}>{t.contextTitle}</h2>
            <p style={bodyStyle}>{t.contextP1}</p>
            <p style={{ ...bodyStyle, marginTop: "1rem" }}>{t.contextP2}</p>
          </div>

          <div>
            <h2 style={headingStyle}>{t.solutionTitle}</h2>
            <p style={bodyStyle}>{t.solutionP1}</p>
            <p style={{ ...bodyStyle, marginTop: "1rem" }}>{t.solutionP2}</p>
          </div>

          <div>
            <h2 style={headingStyle}>{t.featuresTitle}</h2>
            <Rows items={t.features} />
          </div>

          <div>
            <h2 style={headingStyle}>{t.techTitle}</h2>
            <p style={bodyStyle}>{t.techP1}</p>
            <Rows items={t.highlights} />
          </div>

          {/* Números */}
          <div>
            <h2 style={headingStyle}>{t.numbersTitle}</h2>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
              gap: "0.75rem",
              marginTop: "1.5rem",
            }}>
              {t.numbers.map((item) => (
                <div key={item.label} style={{
                  padding: "1.25rem",
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "0.5rem",
                }}>
                  <p style={{
                    fontSize: "1.75rem",
                    fontWeight: 600,
                    color: "var(--text)",
                    letterSpacing: "-0.02em",
                    fontVariantNumeric: "tabular-nums",
                    marginBottom: "0.25rem",
                  }}>
                    {item.value}
                  </p>
                  <p style={{ fontSize: "0.8125rem", color: "var(--muted)" }}>
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

const headingStyle: React.CSSProperties = {
  fontSize: "1.125rem",
  fontWeight: 600,
  color: "var(--text)",
  letterSpacing: "-0.01em",
  marginBottom: "0.75rem",
};

const bodyStyle: React.CSSProperties = {
  fontSize: "0.9375rem",
  color: "var(--muted)",
  lineHeight: 1.75,
};
