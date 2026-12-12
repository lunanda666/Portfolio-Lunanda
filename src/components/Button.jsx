import { Link } from "react-router-dom";

const variants = {
  primary: "bg-[var(--primary)] text-[var(--on-primary)] hover:brightness-110",
  secondary: "border border-[var(--stroke)] hover:border-[var(--accent)]",
  text: "text-[var(--accent)] hover:underline underline-offset-4",
};

// Um link para navegar, um botão para executar uma ação na página.
export default function Button({ children, variant = "primary", to, href, ...props }) {
  const size = variant === "text" ? "min-h-10" : "min-h-12 px-6";
  const style = `inline-flex items-center justify-center gap-3 rounded-lg text-sm font-bold transition ${size} ${variants[variant]}`;
  if (to) return <Link className={style} to={to} {...props}>{children}</Link>;
  if (href) {
    return <a className={style} href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;
  }
  return <button className={style} type="button" {...props}>{children}</button>;
}
