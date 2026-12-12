import Button from "../components/Button.jsx";
import Icon from "../components/Icon.jsx";

export default function About() {
    return (
        <section className="wrap page">

            <p className="eyebrow">
                Engenharia da Computação
            </p>

            <h1 className="page-title">
                Sobre mim<span className="accent">.</span>
            </h1>

            <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-24">

                <div>

                    <div className="muted mb-8 space-y-5 text-lg leading-8">

                        <p>
                            Olá, tudo bem? Me chamo Lunanda,
                            é um prazer ter você aqui!
                            Estudo Engenharia da Computação e
                            estou aprendendo a construir aplicações
                            para a web.
                        </p>

                        <p>
                            Gosto de criar experiências únicas para
                            meus usuários, proporcionando conforto,
                            praticidade e acrescentando um pouquinho
                            da minha personalidade em tudo o que faço.
                        </p>

                        <p>
                            Fora do código, gosto de música e de
                            tocar instrumentos. Também produzo vídeos
                            sobre jogos e escrevo roteiros de RPG.
                        </p>

                        <p>
                            Quando penso no meu futuro, tenho a
                            certeza de que, em algum momento,
                            conseguirei dar vida aos meus personagens
                            dentro de jogos e sites.
                        </p>

                        <p>
                            Como diria uma das minhas personagens
                            favoritas,{" "}

                            <span
                                className="zoe-name"
                                tabIndex={0}
                            >
                                Zoe “NEON”

                                <span className="zoe-preview">

                                    <img
                                        src="/images/zoe-neon.png"
                                        alt="Marca da personagem Zoe NEON"
                                    />

                                    <span className="zoe-caption">
                                        ZOE · NEON
                                    </span>

                                </span>

                            </span>

                            , criada por um dos meus melhores amigos...
                        </p>

                        <blockquote className="neon-quote">

                            “A energia é a base de tudo. Da pequena
                            faísca que acende uma chama à força que
                            move uma grande máquina, cada avanço
                            tecnológico nos aproxima do futuro.

                            <br />
                            <br />

                            E, às vezes, tudo o que a humanidade
                            precisa para dar o próximo passo é de
                            uma única faísca.”

                        </blockquote>

                    </div>

                    <Button to="/projetos">
                        Ver projetos
                        <Icon name="arrow" />
                    </Button>

                </div>

                <aside className="border-t border-[var(--line)] pt-6">

                    <h2 className="mb-6 flex items-center gap-2 font-display text-3xl tracking-tight">

                        <span className="accent -mt-1">
                            <Icon name="star" />
                        </span>

                        O que estudo

                    </h2>

                    <dl className="space-y-6">

                        <div>
                            <dt className="mono">
                                Desenvolvimento Backend
                            </dt>

                            <dd className="mt-2">
                                Python e Java
                            </dd>
                        </div>

                        <div>
                            <dt className="mono">
                                Desenvolvimento Web
                            </dt>

                            <dd className="mt-2">
                                React, JavaScript, HTML e CSS
                            </dd>
                        </div>

                        <div>
                            <dt className="mono">
                                Design e Prototipação
                            </dt>

                            <dd className="mt-2">
                                Figma e UX/UI Design
                            </dd>
                        </div>

                        <div>
                            <dt className="mono">
                                Ferramentas
                            </dt>

                            <dd className="mt-2">
                                Git, GitHub, VS Code e IntelliJ IDEA
                            </dd>
                        </div>

                        <div>
                            <dt className="mono">
                                Interesses profissionais
                            </dt>

                            <dd className="mt-2">
                                Desenvolvimento de software,
                                sistemas backend e desenvolvimento
                                de jogos.
                            </dd>
                        </div>

                    </dl>

                </aside>

            </div>

        </section>
    );
}