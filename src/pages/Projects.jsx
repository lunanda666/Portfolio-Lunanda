import { useState } from "react";
import Card from "../components/Card.jsx";
import Button from "../components/Button.jsx";
import Icon from "../components/Icon.jsx";
import { useRepositories } from "../hooks/useRepositories.js";
import { githubProfile } from "../services/api.js";
import { captions } from "../data/projects.js";

const dateFormat = new Intl.DateTimeFormat("pt-BR", { dateStyle: "short" });

function RepositoryGrid({ items }) {
  const [language, setLanguage] = useState("Todas");
  const languages = [...new Set(items.map((item) => item.language).filter(Boolean))];
  const visible = items.filter((item) => language === "Todas" || item.language === language);

  return (
    <>
      <div role="group" aria-label="Filtrar por linguagem" className="mb-7 flex flex-wrap gap-2">
        {["Todas", ...languages].map((option) => (
          <button key={option} type="button" className="filter-button"
            onClick={() => setLanguage(option)} aria-pressed={language === option}>
            {option}
          </button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((repo) => {
          const [title, description] = Object.hasOwn(captions, repo.name)
            ? captions[repo.name]
            : [repo.name, repo.description];
          return (
            <Card key={repo.id} title={title} label={repo.language || "Repositório"}
              description={description || "Veja os arquivos e o histórico do projeto no GitHub."}>
              {repo.updated_at && (
                <p className="muted mb-2 text-xs">
                  Atualizado em <time dateTime={repo.updated_at}>{dateFormat.format(new Date(repo.updated_at))}</time>
                </p>
              )}
              <Button title={repo.name} variant="text" href={repo.html_url} aria-label={`Ver código de ${title} no GitHub`}>
                Ver código <Icon name="external" size={16} />
              </Button>
            </Card>
          );
        })}
      </div>
    </>
  );
}

export default function Projects() {
  const { status, items, error, retry } = useRepositories();

  return (
    <section className="wrap page">
      <p className="eyebrow">GitHub · @lunanda666</p>
      <h1 className="page-title">Projetos<span className="accent">.</span></h1>
      <div className="mb-9 flex flex-wrap items-center justify-between gap-4">
        <p className="muted max-w-lg leading-7">Meus repositórios públicos mais recentes no GitHub. Escolha uma linguagem para filtrar os projetos.</p>
        <Button variant="secondary" href={`${githubProfile}?tab=repositories`}>Todos no GitHub <Icon name="external" /></Button>
      </div>

      {status === "loading" && (
        <p role="status" className="muted flex items-center gap-3 py-10">
          <span aria-hidden="true" className="accent h-5 w-5 rounded-full border-2 border-current border-t-transparent motion-safe:animate-spin" />
          Buscando repositórios…
        </p>
      )}
      {status === "error" && (
        <Card title="Não consegui carregar os projetos">
          <p role="alert" className="muted mb-5 mt-2">{error}</p>
          <Button onClick={retry}>Tentar novamente</Button>
        </Card>
      )}
      {status === "empty" && (
        <Card title="Nenhum repositório público por aqui" description="Volte mais tarde para ver as novidades.">
          <Button onClick={retry} variant="secondary">Atualizar lista</Button>
        </Card>
      )}
      {status === "success" && <RepositoryGrid items={items} />}
    </section>
  );
}
