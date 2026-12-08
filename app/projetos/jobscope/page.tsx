"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { useT } from "../../components/LanguageProvider";

const dict = {
  pt: {
    back: "← Projetos",
    title: "Jobscope",
    intro: "Rastreador de candidaturas que transforma um link de vaga em dados acionáveis: um pipeline assíncrono na AWS lê a página, extrai as skills exigidas e cruza com o seu currículo para mostrar o gap entre o que o mercado pede e o que você tem. A Descoberta traz as vagas até você, e o cv-maker escreve a candidatura.",
    cta: "Ver ao vivo →",
    github: "GitHub →",
    testLogin: "login de teste: user1 / user1",
    modalTitle: "Antes de entrar",
    modalDesc: "O app fica atrás de uma tela de login e não tem cadastro aberto — use as credenciais de teste:",
    modalUser: "usuário",
    modalPass: "senha",
    modalCopy: "copiar",
    modalCopied: "copiado!",
    modalOpen: "Abrir o app →",
    modalCancel: "Voltar",
    contextTitle: "O Contexto e o Desafio",
    contextP1: "A busca por emprego é cega: você aplica para dezenas de vagas sem saber quais skills se repetem no mercado que está mirando, e adaptar o currículo para cada vaga à mão é caro demais para ser viável. O Jobscope resolve isso invertendo o fluxo — você cola a URL da vaga e um pipeline assíncrono lê a página, identifica empresa e cargo e extrai as skills exigidas. Ao enviar seu currículo, o dashboard cruza o que o mercado pede com o que você tem.",
    contextP2: "O desafio técnico foi rodar tudo isso 100% serverless, com a infraestrutura inteira versionada como código e custo ocioso zero: sem servidor ligado, o que se paga é só a chamada de IA, medida em dólar a cada uso.",
    techTitle: "Destaques Técnicos e Engenharia",
    techP1: "O diferencial do projeto não está no CRUD, mas na engenharia ao redor: extração via LLM sem scraper, processamento fora do caminho da requisição e uma infraestrutura inteira definida em código, com deploy automático sem chaves de acesso.",
    highlights: [
      {
        title: "Intake por URL",
        desc: "Você cola o link e o modelo (Claude Haiku com web fetch) busca e lê a própria página da vaga — não há scraper para manter nem formulário para preencher. O currículo em PDF é lido nativamente pelo mesmo pipeline e vira um perfil estruturado: nome, cargo, localização e skills.",
      },
      {
        title: "Pipeline Assíncrono",
        desc: "Tanto a vaga quanto o currículo são processados fora do caminho da requisição via SQS + Lambda, com DLQ e partial batch failures para retries seguros. A UI responde imediatamente e os resultados vão preenchendo conforme chegam. O upload do currículo vai por presigned PUT direto para o S3, sem passar pelo API Gateway.",
      },
      {
        title: "Dashboard de Skill Gap",
        desc: "As skills pedidas pelas vagas são cruzadas com o seu perfil: o que você tem, o que falta ranqueado pela frequência com que o mercado pede, um score de aderência por vaga e as skills que você domina e ninguém pede.",
      },
      {
        title: "Descoberta de Vagas",
        desc: "Coleta vagas remotas que aceitam quem mora no Brasil em várias fontes (Himalayas, Remotive, Remote OK, Rebase, 4 Day Week, Y Combinator e os ATS Greenhouse, Lever e Ashby), deduplica e aplica regras em código puro (área, elegibilidade LATAM, experiência), que não custam nada. Só o que passa chega ao Claude, oito vagas por chamada, para uma nota de 0 a 100 com o motivo em duas linhas. Um veredito LATAM do modelo precisa citar o anúncio: citação que não está no texto manda a vaga para revisão em vez da lista. A coleta é compartilhada, mas notas, configurações e execuções são de cada pessoa.",
      },
      {
        title: "cv-maker",
        desc: "Gera currículo e carta de apresentação escritos para uma vaga específica, selecionando conteúdo de um perfil único (o currículo mais um \"about you\" com o que o currículo não diz, que vale onde os dois discordam) — nada inventado, para que toda afirmação sobreviva à entrevista. Ambos respeitam regras de ATS e o limite de uma página, com preview A4 lado a lado mostrando a ocupação real da página medida pelo navegador e um relatório de cobertura do que entrou, do que faltou e do que foi cortado. Baixa em PDF e DOCX, e escreve também mensagens de LinkedIn, e-mail de candidatura e respostas a perguntas do formulário.",
      },
      {
        title: "Infraestrutura 100% Código",
        desc: "Toda a stack é AWS CDK em TypeScript: CloudFront + S3 privado (OAC), API Gateway HTTP API, Lambda em Node 22 e DynamoDB single-table on-demand. Um comando sobe tudo. A AWS fica no free tier; o único custo variável é o do LLM.",
      },
      {
        title: "Contas com Teto de Gasto",
        desc: "Cada chamada ao modelo registra tokens e custo em dólar. O dono não tem limite, o testador tem um teto de US$ 3 em gasto real, e a demo pública é só leitura: o servidor recusa qualquer rota que não seja GET e mostra dados de exemplo. Todo botão que gasta token pede confirmação antes.",
      },
      {
        title: "CI/CD sem Chaves de Acesso",
        desc: "O deploy é automático via GitHub Actions assumindo uma role IAM por OIDC — nenhuma credencial guardada no repositório. Isso rendeu um bug de produção real: o subject claim do OIDC do GitHub embute IDs numéricos, e a trust policy só passou a casar depois de ser escopada para a forma com IDs, diagnosticada via CloudTrail.",
      },
    ],
    roadmapTitle: "Próximos Passos",
    roadmapP1: "O app já é multiusuário e já trocou de provedor de LLM sem mexer no resto da stack. As próximas etapas atacam a qualidade das vagas e a escrita do currículo.",
    roadmap: [
      {
        title: "Vagas sem Intermediário",
        desc: "Priorizar vagas com link direto para o ATS da empresa e barrar revendedores de vaga e cadeias de agregadores, que hoje são a maior parte do ruído da Descoberta.",
      },
      {
        title: "Worker de Currículo",
        desc: "Um worker no computador do dono, em modelo pull e sem porta aberta, que roda o Claude Code da própria assinatura para escrever cada currículo a partir do perfil-mestre, sem permissão de editar o perfil.",
      },
    ],
  },
  en: {
    back: "← Projects",
    title: "Jobscope",
    intro: "Job application tracker that turns a posting link into actionable data: an async AWS pipeline reads the page, extracts the required skills and matches them against your resume to show the gap between what the market asks for and what you have. Discovery brings the jobs to you, and the cv-maker writes the application.",
    cta: "View live →",
    github: "GitHub →",
    testLogin: "test login: user1 / user1",
    modalTitle: "Before you enter",
    modalDesc: "The app sits behind a login screen and has no open sign-up — use the test credentials:",
    modalUser: "user",
    modalPass: "password",
    modalCopy: "copy",
    modalCopied: "copied!",
    modalOpen: "Open the app →",
    modalCancel: "Back",
    contextTitle: "Context and Challenge",
    contextP1: "Job hunting is blind: you apply to dozens of postings without knowing which skills keep repeating in the market you're aiming at, and tailoring your resume for each posting by hand is too expensive to be viable. Jobscope solves this by inverting the flow — you paste the posting URL and an async pipeline reads the page, identifies company and role, and extracts the required skills. Once you upload your resume, the dashboard matches what the market asks for against what you have.",
    contextP2: "The technical challenge was running all of it 100% serverless, with the entire infrastructure versioned as code and zero idle cost: with no server running, the only thing paid for is the AI call, measured in dollars on every use.",
    techTitle: "Technical Highlights and Engineering",
    techP1: "The project's differentiator is not the CRUD, but the engineering around it: LLM-based extraction with no scraper, processing off the request path, and an entire infrastructure defined in code with automatic deploys and no stored access keys.",
    highlights: [
      {
        title: "URL-only Intake",
        desc: "You paste the link and the model (Claude Haiku with web fetch) fetches and reads the posting page itself — no scraper to maintain, no form to fill in. The PDF resume is read natively by the same pipeline and becomes a structured profile: name, title, location and skills.",
      },
      {
        title: "Async Pipeline",
        desc: "Both the posting and the resume are processed off the request path through SQS + Lambda, with a DLQ and partial batch failures for safe retries. The UI answers immediately and fills in as results land. The resume upload goes through a presigned PUT straight to S3, never passing through API Gateway.",
      },
      {
        title: "Skill Gap Dashboard",
        desc: "Requested skills are matched against your profile: what you have, what you're missing ranked by how often the market asks for it, a match score per application, and the skills you master that nobody asks for.",
      },
      {
        title: "Job Discovery",
        desc: "Collects remote jobs open to people living in Brazil from several sources (Himalayas, Remotive, Remote OK, Rebase, 4 Day Week, Y Combinator and the Greenhouse, Lever and Ashby ATSs), deduplicates them and applies plain-code rules (field, LATAM eligibility, experience) that cost nothing. Only what passes reaches Claude, eight jobs per call, for a 0 to 100 score with a two-line reason. A LATAM verdict from the model must quote the posting: a quote that is not in the text sends the job to review instead of the list. The collection is shared, but scores, settings and runs belong to each person.",
      },
      {
        title: "cv-maker",
        desc: "Generates a resume and cover letter written for one specific posting, selecting content from a single profile (the resume plus an \"about you\" with what the resume doesn't say, which wins where they disagree) — nothing invented, so every claim survives the interview. Both are checked against ATS rules and a one-page limit, with a side-by-side A4 preview showing the real page occupancy as measured by the browser, and a coverage report of what made it in, what was missing and what was cut. Downloads as PDF and DOCX, and also writes LinkedIn messages, an application e-mail and answers to form questions.",
      },
      {
        title: "Infrastructure as 100% Code",
        desc: "The whole stack is AWS CDK in TypeScript: CloudFront + private S3 (OAC), API Gateway HTTP API, Lambda on Node 22 and single-table on-demand DynamoDB. One command deploys everything. AWS stays inside the free tier; the only variable cost is the LLM.",
      },
      {
        title: "Accounts with a Spending Cap",
        desc: "Every model call logs tokens and cost in dollars. The owner has no limit, a tester has a US$ 3 cap on real spend, and the public demo is read-only: the server refuses any route that isn't a GET and shows sample data. Every button that spends tokens asks for confirmation first.",
      },
      {
        title: "CI/CD with No Access Keys",
        desc: "Deploys run automatically through GitHub Actions assuming an IAM role via OIDC — no credentials stored in the repository. It even surfaced a real production bug: GitHub's OIDC subject claim embeds numeric IDs, and the trust policy only matched after being scoped to the ID form, diagnosed through CloudTrail.",
      },
    ],
    roadmapTitle: "Next Steps",
    roadmapP1: "The app is already multi-user and has already switched LLM providers without touching the rest of the stack. The next steps tackle job quality and resume writing.",
    roadmap: [
      {
        title: "Jobs without Middlemen",
        desc: "Prioritize postings that link straight to the company's ATS and block job resellers and aggregator chains, which are most of the noise in Discovery today.",
      },
      {
        title: "Resume Worker",
        desc: "A worker on the owner's computer, pull-based with no open port, that runs Claude Code on the owner's own subscription to write each resume from the master profile, with no permission to edit the profile.",
      },
    ],
  },
};

const images = [
  { src: "/jobscope-2.png", alt: "Jobscope - Descoberta com vagas pontuadas contra o perfil" },
  { src: "/jobscope-1.png", alt: "Jobscope - dashboard com currículo, about you e skills mais pedidas" },
  { src: "/jobscope-3.png", alt: "Jobscope - candidaturas com skills extraídas de cada vaga" },
  { src: "/jobscope-4.png", alt: "Jobscope - cv-maker com currículo e carta por vaga" },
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

const LIVE_URL = "https://www.jobscope.space";
const TEST_CREDENTIAL = "user1";

export default function Jobscope() {
  const t = useT(dict);
  const [showLogin, setShowLogin] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyCredential = () => {
    navigator.clipboard.writeText(TEST_CREDENTIAL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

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

        {/* Stack + Links */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          marginBottom: "3rem",
          flexWrap: "wrap",
        }}>
          <button
            onClick={() => setShowLogin(true)}
            className="btn-primary"
            style={{ fontSize: "0.8125rem", padding: "0.5rem 1rem", border: "none", cursor: "pointer" }}
          >
            {t.cta}
          </button>
          <span style={{
            fontSize: "0.72rem",
            fontFamily: "var(--font-geist-mono)",
            color: "var(--muted)",
            border: "1px solid var(--border)",
            borderRadius: "0.375rem",
            padding: "0.35rem 0.6rem",
          }}>
            {t.testLogin}
          </span>
          <a
            href="https://github.com/Kaleugit/jobscope"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: "0.8125rem",
              color: "var(--muted)",
              textDecoration: "none",
              padding: "0.5rem 0",
              transition: "color 0.15s ease",
            }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--text)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}
          >
            {t.github}
          </a>
          <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
            {["AWS CDK", "TypeScript", "Node.js", "AWS Lambda", "API Gateway", "DynamoDB", "Amazon S3", "CloudFront", "Amazon SQS", "GitHub Actions", "OIDC", "React", "Vite", "Claude Haiku"].map((tag) => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>
        </div>

        {/* Modal de credenciais de teste */}
        {showLogin && (
          <div
            onClick={() => setShowLogin(false)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(9,9,11,0.75)",
              zIndex: 50,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "1.5rem",
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={t.modalTitle}
              style={{
                background: "var(--bg)",
                border: "1px solid var(--border)",
                borderRadius: "0.75rem",
                padding: "2rem",
                maxWidth: "26rem",
                width: "100%",
              }}
            >
              <h3 style={{
                fontSize: "1.125rem",
                fontWeight: 600,
                color: "var(--text)",
                letterSpacing: "-0.01em",
                marginBottom: "0.75rem",
              }}>
                {t.modalTitle}
              </h3>
              <p style={{
                fontSize: "0.875rem",
                color: "var(--muted)",
                lineHeight: 1.65,
                marginBottom: "1.25rem",
              }}>
                {t.modalDesc}
              </p>
              <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "0.75rem",
                border: "1px solid var(--border)",
                borderRadius: "0.5rem",
                padding: "0.75rem 1rem",
                marginBottom: "1.5rem",
                fontFamily: "var(--font-geist-mono)",
                fontSize: "0.8125rem",
              }}>
                <span style={{ color: "var(--text)" }}>
                  {t.modalUser}: user1 · {t.modalPass}: user1
                </span>
                <button
                  onClick={copyCredential}
                  style={{
                    background: "transparent",
                    border: "1px solid var(--border)",
                    borderRadius: "0.375rem",
                    color: copied ? "var(--accent)" : "var(--muted)",
                    fontFamily: "var(--font-geist-mono)",
                    fontSize: "0.72rem",
                    padding: "0.3rem 0.6rem",
                    cursor: "pointer",
                    flexShrink: 0,
                    transition: "color 0.15s ease",
                  }}
                >
                  {copied ? t.modalCopied : t.modalCopy}
                </button>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <a
                  href={LIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ fontSize: "0.8125rem", padding: "0.5rem 1rem" }}
                  onClick={() => setShowLogin(false)}
                >
                  {t.modalOpen}
                </a>
                <button
                  onClick={() => setShowLogin(false)}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "var(--muted)",
                    fontSize: "0.8125rem",
                    cursor: "pointer",
                    padding: "0.5rem 0",
                  }}
                >
                  {t.modalCancel}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Carrossel */}
        <div className="detail-media"><Carousel /></div>

        {/* Conteudo */}
        <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>

          {/* Contexto */}
          <div>
            <h2 style={headingStyle}>{t.contextTitle}</h2>
            <p style={bodyStyle}>
              {t.contextP1}
            </p>
            <p style={{ ...bodyStyle, marginTop: "1rem" }}>
              {t.contextP2}
            </p>
          </div>

          {/* Destaques Técnicos */}
          <div>
            <h2 style={headingStyle}>{t.techTitle}</h2>
            <p style={bodyStyle}>
              {t.techP1}
            </p>

            <div style={{ marginTop: "1.5rem", display: "flex", flexDirection: "column", gap: 0, borderTop: "1px solid var(--border)" }}>
              {t.highlights.map((item) => (
                <div key={item.title} className="detail-row">
                  <p className="detail-row-title">
                    {item.title}
                  </p>
                  <p className="detail-row-desc">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Roadmap */}
          <div>
            <h2 style={headingStyle}>{t.roadmapTitle}</h2>
            <p style={bodyStyle}>
              {t.roadmapP1}
            </p>
            <div style={{ marginTop: "1.5rem", display: "flex", flexDirection: "column", gap: 0, borderTop: "1px solid var(--border)" }}>
              {t.roadmap.map((item) => (
                <div key={item.title} className="detail-row">
                  <p className="detail-row-title">
                    {item.title}
                  </p>
                  <p className="detail-row-desc">
                    {item.desc}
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
