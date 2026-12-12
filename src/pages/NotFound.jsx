import Button from "../components/Button.jsx";

export default function NotFound() {
  return (
    <section className="wrap page">
      <p className="eyebrow">Erro 404</p>
      <h1 className="page-title">Página não encontrada<span className="accent">.</span></h1>
      <Button to="/">Voltar ao início</Button>
    </section>
  );
}
