# Portfólio de Lunanda Mendes

Sou estudante de Engenharia da Computação. Neste portfólio, apresento meus projetos e os repositórios públicos do meu [GitHub](https://github.com/lunanda666). Na página inicial, cada uma das 20 faces do dado de RPG traz uma comparação com uma habilidade minha.

Este projeto corresponde à entrega parcial da Semana 14 de Desenvolvimento de Interfaces Dinâmicas e Reativas.

## Escopo da primeira versão

| Página | Rota | O que dá para fazer |
| --- | --- | --- |
| Início | `/` | Rolar o D20, conhecer o Compra Inteligente, explorar o protótipo da Central de Atendimento e ler sobre o Universo RPG. |
| Sobre | `/sobre` | Conhecer minha formação, meus interesses e as tecnologias que estudo. |
| Projetos | `/projetos` | Consultar repositórios públicos, filtrar por linguagem e abrir cada projeto no GitHub. |

O tema claro ou escuro vale para todas as páginas. A aplicação guarda a escolha na chave `portfolio-theme` do `localStorage`. O tema inicial é escuro. Se o navegador bloquear o armazenamento, a troca continua funcionando durante a visita.

Na próxima etapa, pretendo detalhar os projetos e preparar a publicação do site. A versão atual usa `BrowserRouter`. Na hospedagem, as rotas da aplicação precisam servir o arquivo `index.html` também quando o visitante acessar diretamente uma página como `/sobre`.

## Como executar

Recomendo Node.js 22 (a partir da versão 22.13) ou Node.js 24, com npm. Na pasta que contém `package.json`, execute o comando abaixo na primeira vez, com acesso à internet.

```sh
npm run iniciar
```

O comando confere os arquivos principais, instala as dependências com `npm ci --include=dev`, executa as verificações e inicia o Vite. O navegador deve abrir sozinho. Também é possível abrir o endereço da linha Local no terminal. O Vite é instalado no próprio projeto.

Para encerrar o servidor, pressione Ctrl + C. Nas próximas vezes, basta executar o comando abaixo.

```sh
npm run dev
```

| Comando | Finalidade |
| --- | --- |
| `npm run conferir` | Identificar arquivos essenciais ausentes ou vazios e verificar a versão do Node. |
| `npm run lint` | Verificar o código em `src` com ESLint. |
| `npm test` | Executar os testes do serviço com respostas simuladas, sem consumir consultas do GitHub. |
| `npm run build` | Gerar a versão de produção na pasta `dist`. |
| `npm run check` | Rodar lint, testes e build em sequência. |
| `npm run preview` | Abrir localmente a versão gerada pelo build. |

## Organização do projeto

| Local | Responsabilidade |
| --- | --- |
| [src/App.jsx](src/App.jsx) | Configura as rotas aninhadas do React Router e a página de rota desconhecida. |
| [src/pages](src/pages) | Reúne as páginas Início, Sobre e Projetos e a tela de erro 404. |
| [src/components](src/components) | Contém o layout com Header, Footer e Outlet, além de Button, Card, ícones, capas e D20. |
| [src/services/api.js](src/services/api.js) | Faz a chamada assíncrona ao GitHub e valida a resposta. |
| [src/contexts](src/contexts) | Mantém o contexto e o provedor do tema. |
| [src/hooks](src/hooks) | Expõe o tema com `useTheme` e gerencia o ciclo das consultas com `useRepositories`. |
| [src/data/projects.js](src/data/projects.js) | Guarda a seleção de destaques e textos curtos para repositórios com nomes extensos. |
| [src/index.css](src/index.css) | Define as cores, fontes e regras globais em conjunto com o Tailwind CSS 3. |
| [scripts/conferir.mjs](scripts/conferir.mjs) | Verifica a estrutura esperada antes da instalação. |
| [tests/api.test.js](tests/api.test.js) | Verifica cenários de sucesso, resposta vazia, falhas HTTP, rede, formato inválido e cancelamento. |

## Integração com o GitHub

Ao abrir Projetos, o hook `useRepositories` executa um efeito que chama `fetchRepositories`. O serviço usa `fetch` e `async/await` para consultar [até 12 repositórios públicos, ordenados pela última atualização](https://api.github.com/users/lunanda666/repos?sort=updated&per_page=12). A consulta é pública e dispensa configuração de credenciais.

A página mostra o andamento da consulta. O serviço verifica `response.ok` porque uma resposta HTTP como 404 ou 500 pode chegar normalmente ao `fetch`. Se houver erro de rede, limite de consultas ou demora acima de 12 segundos, o visitante recebe uma explicação e pode tentar novamente. Se a lista vier vazia, a página oferece uma opção de atualização. Ao sair da rota, o efeito cancela a consulta e limpa o temporizador.

Os filtros operam sobre os resultados já carregados. A linguagem, a data de atualização e o endereço de cada projeto vêm da API. Alguns projetos têm títulos e resumos curtos definidos no portfólio. Os demais usam o nome e a descrição do GitHub.

## Projetos em destaque

Escolhi os destaques da página inicial separadamente da consulta à API. Assim, mesmo que o GitHub esteja indisponível, os cartões continuam visíveis e o protótipo no Figma permanece acessível pelo link direto.

- [Compra Inteligente](https://github.com/lunanda666/Compra-Inteligente) reúne o trabalho de Design de Experiência e Prototipação sobre comparação de produtos.
- [Central de Atendimento](https://sesame-stew-11937977.figma.site) é um protótipo de Projetos Integradores para organizar o atendimento em uma clínica.
- **Universo RPG** é uma ideia de plataforma autoral com personagens, histórias e fichas de RPG. O cartão mostra “Em breve” enquanto o projeto está em planejamento.

## Reflexão

**Qual a importância de separar as páginas (`pages`) dos componentes reutilizáveis (`components`) e da lógica de API (`services`) em um projeto React que está crescendo?**

Essa separação me ajuda a identificar onde fazer uma mudança e o que preciso testar. No portfólio, Início e Projetos usam o mesmo `Card`. Se eu quiser melhorar o contraste dos cartões nas duas páginas, posso fazer esse ajuste em um único componente. Se quiser mudar apenas a ordem dos destaques, posso editar os dados da página inicial sem alterar a lista do GitHub.

A página Projetos decide o que mostrar durante o carregamento, depois de um erro ou quando os dados chegam. O serviço conhece o endereço da API e verifica a resposta HTTP. Assim, posso testar como o programa reage a um erro 404 sem abrir o navegador ou derrubar a conexão de propósito. Se eu trocar a fonte dos dados no futuro, posso adaptar o serviço e manter a interface, desde que o formato de saída continue compatível.

## Como conferir a entrega

1. Navegue pelas três páginas e confira qual link do menu está ativo.
2. Troque o tema, atualize a página e confira se a preferência foi mantida.
3. Na página inicial, role o D20 e confira a frase do resultado. Teste os links dos dois primeiros cartões e a indicação “Em breve” no terceiro.
4. Em Sobre, passe o mouse sobre Zoe “NEON” ou navegue com a tecla Tab até o nome para ver a marca da personagem.
5. Em Projetos, filtre por uma linguagem e volte para Todas. Confira se o link de cada cartão aponta para o repositório correspondente.
6. Com a aplicação aberta, simule o modo offline nas ferramentas do navegador e navegue de Sobre para Projetos. Volte ao modo online e clique em Tentar novamente.
7. Acesse uma rota inexistente e use Voltar ao início.

## Créditos

Desenvolvido por Lunanda Mendes com React, Vite, React Router e Tailwind CSS. As fontes Manrope, Newsreader e IBM Plex Mono são servidas localmente. As licenças acompanham os arquivos em [public/fonts](public/fonts).

Site no vercel: https://portfolio-lunanda-fb6l8x699-lrms1.vercel.app/

