import { highlights } from "../data/projects.js";
import Dice from "../components/Dice.jsx";
import Card from "../components/Card.jsx";
import ProjectCover from "../components/ProjectCover.jsx";
import Button from "../components/Button.jsx";
import Icon from "../components/Icon.jsx";

export default function Home() {
  return (
    <div className="wrap">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Engenharia da Computação</p>
          <h1 className="hero-name">Lunanda Mendes<span className="accent">.</span></h1>
          <p className="muted max-w-[28rem] text-lg leading-relaxed">
            Sou desenvolvedora em formação. Crio interfaces com React, estudo Python e guardo um espaço pra música e RPG.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/projetos">Ver projetos <Icon name="arrow" /></Button>
            <Button to="/sobre" variant="secondary">Sobre mim</Button>
          </div>
        </div>
        <Dice />
      </section>
      <section className="border-t border-[var(--line)] pb-20 pt-10 sm:pt-12" aria-label="Projetos em destaque">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-x-5 gap-y-1">
          <h2 className="flex items-center gap-3 font-display text-[clamp(1.75rem,3vw,2.6rem)] tracking-[-0.04em]">
            <span className="accent -mt-2"><Icon name="star" size={22} /></span> Projetos em destaque
          </h2>
          <Button to="/projetos" variant="text">Ver todos <Icon name="arrow" size={17} /></Button>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {highlights.map((project) => (
            <Card key={project.name} title={project.name} description={project.summary} label={project.tech}
              cover={<ProjectCover artwork={project.artwork} />}>
              {project.url ? (
                <Button
                  href={project.url}
                  variant="text"
                  aria-label={`${project.action} — ${project.name}`}
                >
                  {project.action} <Icon name="external" size={16} />
                </Button>
              ) : (
                <span className="accent inline-flex min-h-10 items-center gap-2 text-sm font-semibold">
                  <Icon name="star" size={14} /> {project.action}
                </span>
              )}
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
