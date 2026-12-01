import type { ThemeMode } from "../../App";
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

export default function Buttons({
  theme = "dark",
  onToggleTheme,
}: ButtonsProps) {
  const isLight = theme === "light";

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
    </div>
  );
}
