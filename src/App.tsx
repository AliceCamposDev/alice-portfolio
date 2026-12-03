import { useEffect, useState } from "react";
import {
  BrowserRouter,
  NavLink,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import Header from "./components/header/header";
import About from "./components/about/about";
import Stacks from "./components/stacks/stacks";
import Projects from "./components/projects/projects";
import Certifications from "./components/certifications/certifications";
import Buttons from "./components/ui/buttons";
import SequeleiPage from "./components/sequelei/SequeleiPage";

import "./App.css";

export type ThemeMode = "dark" | "light";

const THEME_STORAGE_KEY = "alice-portfolio-theme";

function getInitialTheme(): ThemeMode {
  if (typeof window === "undefined") return "dark";
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return "dark";
}

function PortfolioPage() {
  return (
    <div className="portfolio-page">
      <Header />
      <About />
      <Stacks />
      <Projects />
      <Certifications />
    </div>
  );
}

interface UiKitPageProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

function UiKitPage({ theme, onToggleTheme }: UiKitPageProps) {
  return <Buttons theme={theme} onToggleTheme={onToggleTheme} />;
}

function AppLayout() {
  const location = useLocation();
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  const isDark = theme === "dark";
  const pageName =
    location.pathname === "/ui-kit"
      ? "UI KIT"
      : location.pathname === "/sequelei"
        ? "SEQUELEI QUERYPILOT"
        : "PORTFÓLIO";

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  return (
    <div className={`app-shell theme-${theme}`}>
      <div className="neon-grid" aria-hidden="true" />

      <aside className="sidebar">
        <div className="sidebar__brand">ALICE</div>

        <nav className="sidebar__nav" aria-label="Navegação principal">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Portfólio
          </NavLink>
          <NavLink
            to="/sequelei"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Sequelei QueryPilot
          </NavLink>
          <NavLink
            to="/ui-kit"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            UI Kit
          </NavLink>
        </nav>
      </aside>

      <div className="main-panel">
        <header className="topbar">
          <div className="topbar__title">
            <span className="topbar__title-prefix">HUB.ALLICE.GAY//</span>
            <span className="topbar__title__page">{pageName}</span>
          </div>

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
            aria-pressed={!isDark}
          >
            <span aria-hidden="true">{isDark ? "☀️" : "🌙"}</span>
            <span>{isDark ? "Claro" : "Escuro"}</span>
          </button>
        </header>

        <main className="content-shell">
          <Routes>
            <Route path="/" element={<PortfolioPage />} />
            <Route path="/sequelei" element={<SequeleiPage />} />
            <Route
              path="/ui-kit"
              element={
                <UiKitPage theme={theme} onToggleTheme={toggleTheme} />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
