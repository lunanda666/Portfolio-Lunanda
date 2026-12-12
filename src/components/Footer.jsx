import { githubProfile } from "../services/api.js";
import Icon from "./Icon.jsx";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--line)]">
      <div className="wrap muted flex flex-wrap items-center justify-between gap-3 py-7 text-sm">
        <p>© {new Date().getFullYear()} Lunanda</p>
        <a className="github-link" href={githubProfile} target="_blank" rel="noopener noreferrer">
          @lunanda666 <Icon name="external" size={15} />
        </a>
      </div>
    </footer>
  );
}
