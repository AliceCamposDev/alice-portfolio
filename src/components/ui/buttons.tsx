import { useState } from "react";
import type { ThemeMode } from "../../App";
import {
  Accordion,
  Callout,
  CodePreview,
  ComparisonTable,
  FeatureCard,
  SegmentedTabs,
  StatCard,
  type AccordionItemData,
  type ComparisonRow,
  type TabOption,
} from "./kit";
import "./buttons.css";

type ButtonVariantName = "primary" | "secondary" | "ghost" | "danger";
type BadgeTone = "success" | "warning" | "info" | "highlight";

interface ButtonVariantItem {
  label: string;
  variant: ButtonVariantName;
}

interface BadgeItem {
  label: string;
  tone: BadgeTone;
}

interface FontSampleItem {
  label: string;
  value: string;
  size: string;
  weight: number;
}

interface ColorTokenItem {
  name: string;
  cssVar: string;
  dark: string;
  light: string;
}

const buttonVariants: ButtonVariantItem[] = [
  { label: "Primário", variant: "primary" },
  { label: "Secundário", variant: "secondary" },
  { label: "Ghost", variant: "ghost" },
  { label: "Perigoso", variant: "danger" },
];

const badges: BadgeItem[] = [
  { label: "Live", tone: "success" },
  { label: "Draft", tone: "warning" },
  { label: "Beta", tone: "info" },
  { label: "VIP", tone: "highlight" },
];

const fontSamples: FontSampleItem[] = [
  {
    label: "Display",
    value: "Moonlight Ritual",
    size: "clamp(1.75rem, 3vw, 2.4rem)",
    weight: 700,
  },
  { label: "Heading", value: "Seção de destaque", size: "1.45rem", weight: 600 },
  {
    label: "Body",
    value: "Texto de interface com leitura confortável e estilo neon.",
    size: "1rem",
    weight: 400,
  },
  {
    label: "Caption",
    value: "Label / meta / microcopy",
    size: "0.82rem",
    weight: 500,
  },
];

const colorTokens: ColorTokenItem[] = [
  {
    name: "Ink Black · Background",
    cssVar: "--bg-primary",
    dark: "#0B0814",
    light: "#F5F0FA",
  },
  {
    name: "Midnight Violet · Surface",
    cssVar: "--bg-elevated",
    dark: "#171128",
    light: "#FFFFFF",
  },
  {
    name: "Cotton Candy · Primary",
    cssVar: "--color-primary",
    dark: "#FC97B6",
    light: "#DB2777",
  },
  {
    name: "Soft Periwinkle · Secondary",
    cssVar: "--color-secondary",
    dark: "#A994F2",
    light: "#7C3AED",
  },
  {
    name: "Periwinkle · Tertiary",
    cssVar: "--color-tertiary",
    dark: "#ACAAD1",
    light: "#0891B2",
  },
  {
    name: "Lavender · Text",
    cssVar: "--text-primary",
    dark: "#E9E3F0",
    light: "#1A1426",
  },
  {
    name: "Lilac Ash · Muted",
    cssVar: "--text-muted",
    dark: "#9F93AE",
    light: "#7A6B8A",
  },
  {
    name: "Border",
    cssVar: "--border-color",
    dark: "rgba(169,148,242,0.30)",
    light: "rgba(124,58,237,0.28)",
  },
];

interface ButtonsProps {
  theme?: ThemeMode;
  onToggleTheme?: () => void;
}

type DemoTabId = "sql" | "env";

const demoTabs: TabOption<DemoTabId>[] = [
  { id: "sql", label: "SQL Pipeline", tag: "T-SQL" },
  { id: "env", label: "LLM Local", tag: ".env" },
];

const demoCodeByTab: Record<DemoTabId, { title: string; lang: string; code: string }> = {
  sql: {
    title: "consulta_exemplo.sql",
    lang: "T-SQL",
    code: `select top 100
    p.IdPedido,
    c.Nome
from dbo.Pedidos p with (nolock)
join dbo.Clientes c with (nolock) on c.Id = p.IdCliente;`,
  },
  env: {
    title: "agent-proxy/.env",
    lang: "ENV",
    code: `LLM_PROVIDER=local
LLM_BASE_URL=http://localhost:11434/v1
LLM_MODEL=qwen2.5-coder:14b`,
  },
};

const demoComparisonRows: ComparisonRow[] = [
  { feature: "Modo escuro e claro", values: ["Nativo por variáveis", "Manual"] },
  { feature: "Zero vendor lock-in", values: ["Suportado", "Restrito"] },
];

const demoAccordionItems: AccordionItemData[] = [
  {
    id: "kit-1",
    question: "Como esses novos componentes funcionam com temas?",
    answer:
      "Todos consomem diretamente os tokens CSS de src/index.css, adaptando superfícies, bordas e contraste automaticamente entre modo escuro e claro.",
  },
  {
    id: "kit-2",
    question: "Onde eles estão sendo utilizados?",
    answer:
      "Foram criados para a landing page do Sequelei QueryPilot e adicionados ao UI Kit para reutilização em futuras páginas de produto.",
  },
];

export default function Buttons({
  theme = "dark",
  onToggleTheme,
}: ButtonsProps) {
  const isLight = theme === "light";
  const [demoTab, setDemoTab] = useState<DemoTabId>("sql");
  const activeDemoCode = demoCodeByTab[demoTab];

  return (
    <div className="ui-kit-preview">
      <header className="ui-kit-header section-card">
        <div>
          <p className="ui-kit-kicker">Design System · UI Kit</p>
          <h1>Buttons · Inputs · Typography</h1>
        </div>

        {onToggleTheme && (
          <button
            type="button"
            className="ui-kit-toggle"
            onClick={onToggleTheme}
            aria-pressed={isLight}
          >
            {isLight ? "🌙 Modo Escuro" : "☀️ Modo Claro"}
          </button>
        )}
      </header>

      <section className="ui-kit-grid">
        <div className="ui-kit-panel">
          <h2>Botões</h2>

          <div className="button-row">
            {buttonVariants.map((button) => (
              <button
                key={button.variant}
                type="button"
                className={`ui-button ui-button--${button.variant}`}
              >
                {button.label}
              </button>
            ))}
          </div>

          <div className="button-row button-row--stacked">
            <button
              type="button"
              className="ui-button ui-button--primary ui-button--large"
            >
              Ação principal
            </button>
            <button
              type="button"
              className="ui-button ui-button--secondary ui-button--large"
            >
              Ação secundária
            </button>
          </div>
        </div>

        <div className="ui-kit-panel">
          <h2>Inputs</h2>

          <div className="field-stack">
            <label className="ui-field">
              <span>Nome</span>
              <input type="text" placeholder="Alice Campos" />
            </label>

            <label className="ui-field">
              <span>Email</span>
              <input type="email" placeholder="hello@alice.dev" />
            </label>

            <label className="ui-field">
              <span>Senha</span>
              <input type="password" placeholder="••••••••" />
            </label>

            <label className="ui-field">
              <span>Projeto</span>
              <select defaultValue="portfolio">
                <option value="portfolio">Portfolio</option>
                <option value="brand">Brand System</option>
                <option value="app">App UI</option>
              </select>
            </label>

            <label className="ui-field">
              <span>Mensagem</span>
              <textarea rows={4} placeholder="Escreva sua ideia..." />
            </label>
          </div>
        </div>

        <div className="ui-kit-panel">
          <h2>Tipografia</h2>

          <div className="font-list">
            {fontSamples.map((sample) => (
              <div key={sample.label} className="font-sample">
                <span className="font-label">{sample.label}</span>
                <div
                  className="font-preview"
                  style={{ fontSize: sample.size, fontWeight: sample.weight }}
                >
                  {sample.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="ui-kit-panel">
          <h2>Cores</h2>

          <div className="color-grid">
            {colorTokens.map((token) => {
              const value = isLight ? token.light : token.dark;

              return (
                <div key={token.cssVar} className="color-token">
                  <div
                    className="color-token__swatch"
                    style={{ background: `var(${token.cssVar})` }}
                  />
                  <div className="color-token__meta">
                    <strong>{token.name}</strong>
                    <code>{token.cssVar}</code>
                    <span>{value}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="ui-kit-panel">
          <h2>Badges e status</h2>

          <div className="badge-row">
            {badges.map((badge) => (
              <span
                key={badge.label}
                className={`ui-badge ui-badge--${badge.tone}`}
              >
                {badge.label}
              </span>
            ))}
          </div>

          <div className="mini-card-stack">
            <article className="mini-card">
              <span className="mini-card__eyebrow">Case study</span>
              <h3>Nova identidade visual</h3>
              <p>
                Design system com paleta neon, layouts limpos e interação
                fluida.
              </p>
            </article>

            <article className="mini-card mini-card--highlight">
              <span className="mini-card__eyebrow">Highlight</span>
              <h3>Prototipação rápida</h3>
              <p>
                Atalhos de interface pensados para conversão, clareza e
                personalidade.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Novos componentes adicionados para páginas de produto */}
      <section
        className="ui-kit-extensions"
        aria-label="Componentes de produto e documentação"
      >
        <div className="ui-kit-panel ui-kit-panel--full">
          <h2>Métricas (StatCard)</h2>
          <div className="ui-kit-stats-row">
            <StatCard
              value="100k+"
              label="Linhas no grid"
              detail="Indicador primário para números de destaque."
              tone="primary"
            />
            <StatCard
              value="3 níveis"
              label="Gestão de risco"
              detail="Variante secundária da paleta."
              tone="secondary"
            />
            <StatCard
              value="100% local"
              label="Privacidade IA"
              detail="Variante terciária para benefícios técnicos."
              tone="tertiary"
            />
          </div>
        </div>

        <div className="ui-kit-panel ui-kit-panel--full">
          <h2>Alertas e Avisos (Callout)</h2>
          <div className="ui-kit-stack">
            <Callout tone="info" badge="Info" title="Aviso contextual">
              Usado para explicar comportamentos, configurações ou dicas técnicas.
            </Callout>
            <Callout tone="success" badge="Seguro" title="Estado aprovado">
              Indica validações bem-sucedidas, como NOLOCK aplicado ou modo offline.
            </Callout>
            <Callout tone="warning" badge="Revisão" title="Atenção antes de confirmar">
              Destaca operações de escrita ou ações que exigem revisão do usuário.
            </Callout>
            <Callout tone="danger" badge="Crítico" title="Proteção destrutiva">
              Bloqueia comandos de alto risco até confirmação explícita.
            </Callout>
          </div>
        </div>

        <div className="ui-kit-panel ui-kit-panel--full">
          <h2>Abas e Bloco de Código (SegmentedTabs + CodePreview)</h2>
          <div className="ui-kit-stack">
            <SegmentedTabs
              options={demoTabs}
              value={demoTab}
              onChange={setDemoTab}
              ariaLabel="Exemplo de abas segmentadas"
            />
            <CodePreview
              title={activeDemoCode.title}
              language={activeDemoCode.lang}
              code={activeDemoCode.code}
              badge="Interativo"
              badgeTone="success"
            />
          </div>
        </div>

        <div className="ui-kit-panel ui-kit-panel--full">
          <h2>Cards de Funcionalidade (FeatureCard)</h2>
          <div className="ui-kit-feature-row">
            <FeatureCard
              eyebrow="Segurança"
              title="Card com lista de diferenciais"
              description="Ideal para apresentar recursos técnicos e benefícios em landing pages."
              highlights={[
                "Suporta 3 acentos da paleta",
                "Lista opcional com marcadores",
              ]}
              accent="primary"
            />
            <FeatureCard
              eyebrow="Performance"
              title="Card compacto de recurso"
              description="Mantém hierarquia visual clara em grids de 2 ou 3 colunas no desktop e 1 coluna no mobile."
              accent="secondary"
            />
          </div>
        </div>

        <div className="ui-kit-panel ui-kit-panel--full">
          <h2>Tabela Comparativa (ComparisonTable)</h2>
          <ComparisonTable
            columns={["Produto", "Alternativa"]}
            rows={demoComparisonRows}
            highlightColumnIndex={0}
          />
        </div>

        <div className="ui-kit-panel ui-kit-panel--full">
          <h2>FAQ / Acordeão (Accordion)</h2>
          <Accordion items={demoAccordionItems} defaultOpenId="kit-1" />
        </div>
      </section>
    </div>
  );
}
