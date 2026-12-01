import type { ThemeMode } from "../../App";
import "./colors.css";

interface ColorsProps {
  theme?: ThemeMode;
  onToggleTheme?: () => void;
}

interface ColorDemoToken {
  var: string;
  label: string;
  dark: string;
  light: string;
}

const TOKENS: ColorDemoToken[] = [
  {
    var: "--bg-primary",
    label: "Bg Primary",
    dark: "#0B0814",
    light: "#F5F0FA",
  },
  {
    var: "--bg-elevated",
    label: "Bg Elevated",
    dark: "#171128",
    light: "#FFFFFF",
  },
  {
    var: "--color-primary",
    label: "Purple (Primary)",
    dark: "#A855F7",
    light: "#7C3AED",
  },
  {
    var: "--color-primary-strong",
    label: "Purple Dark",
    dark: "#7C3AED",
    light: "#6D28D9",
  },
  {
    var: "--color-pink",
    label: "Pink (Kuromi)",
    dark: "#FC97B6",
    light: "#DB2777",
  },
  {
    var: "--color-cyan",
    label: "Cyan (Stars)",
    dark: "#22D3EE",
    light: "#0891B2",
  },
  {
    var: "--text-primary",
    label: "Text",
    dark: "#E9E3F0",
    light: "#1A1426",
  },
  {
    var: "--text-muted",
    label: "Text Muted",
    dark: "#A69AB8",
    light: "#615475",
  },
  {
    var: "--border-color",
    label: "Border",
    dark: "rgba(168, 85, 247, 0.36)",
    light: "rgba(124, 58, 237, 0.28)",
  },
  {
    var: "--border-soft",
    label: "Border Soft",
    dark: "rgba(168, 85, 247, 0.18)",
    light: "rgba(124, 58, 237, 0.14)",
  },
];

export default function Colors({ theme = "dark", onToggleTheme }: ColorsProps) {
  const isLight = theme === "light";

  return (
    <div className="colors-demo">
      <div className="colors-demo__header">
        <h1>Cores</h1>
        {onToggleTheme && (
          <button
            type="button"
            className="colors-demo__toggle"
            onClick={onToggleTheme}
          >
            {isLight ? "🌙 Modo Escuro" : "☀️ Modo Claro"}
          </button>
        )}
      </div>

      <div className="colors-demo__grid">
        {TOKENS.map((token) => {
          const hex = isLight ? token.light : token.dark;
          return (
            <div key={token.var} className="colors-demo__card">
              <div
                className="colors-demo__swatch"
                style={{ background: `var(${token.var})` }}
              />
              <div className="colors-demo__label">{token.label}</div>
              <div className="colors-demo__var">{token.var}</div>
              <div className="colors-demo__hex">{hex}</div>
            </div>
          );
        })}
      </div>

      <div className="colors-demo__showcase">
        <span className="colors-demo__star--cyan">✦</span> Exemplo da sombra
        neon aplicada <span className="colors-demo__star--pink">✦</span>
      </div>
    </div>
  );
}
