import { Link, NavLink } from "react-router-dom";
import { useTheme } from "../hooks/useTheme.js";
import { githubProfile } from "../services/api.js";
import Icon from "./Icon.jsx";

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const dark = theme === "dark";
  const nextTheme = dark ? "Usar tema claro" : "Usar tema escuro";

  return (
    <header className="border-b border-[var(--line)]">
      <div className="wrap header-grid">
        <Link to="/" className="flex w-fit items-center gap-2 text-xl font-extrabold tracking-[-0.05em]" aria-label="Lunanda, início">
          <span className="accent"><Icon name="logo" size={32} /></span>Lunanda
        </Link>
        <nav aria-label="Principal" className="menu flex justify-center gap-8 text-sm font-semibold sm:gap-10">
          <NavLink to="/" end>Início</NavLink>
          <NavLink to="/sobre">Sobre</NavLink>
          <NavLink to="/projetos">Projetos</NavLink>
        </nav>
        <div className="flex items-center gap-5 justify-self-end">
          <a className="github-link" href={githubProfile} target="_blank" rel="noopener noreferrer" aria-label="GitHub de Lunanda">
            <Icon name="github" size={20} /><span className="hidden sm:inline">GitHub</span>
            <span className="hidden sm:inline"><Icon name="external" size={14} /></span>
          </a>
          <button type="button" onClick={toggleTheme} aria-label={nextTheme} title={nextTheme}
            className="grid h-10 w-10 place-items-center rounded-full border border-[var(--stroke)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]">
            <Icon name={dark ? "sun" : "moon"} size={19} />
          </button>
        </div>
      </div>
    </header>
  );
}
