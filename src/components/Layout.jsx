import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

const titles = { "/": "Portfólio", "/sobre": "Sobre", "/projetos": "Projetos" };

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    const route = pathname.replace(/\/+$/, "") || "/";
    document.title = `${titles[route] ?? "Página não encontrada"} · Lunanda`;
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <a className="sr-only focus:not-sr-only focus:p-4" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" className="grow"><Outlet /></main>
      <Footer />
    </div>
  );
}
