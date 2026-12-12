import { statSync } from "node:fs";

// No uso diário basta confirmar que o Vite está instalado.
if (process.argv.includes("--dev")) {
  if (!statSync("node_modules/vite/bin/vite.js", { throwIfNoEntry: false })) {
    console.error("O Vite ainda não foi instalado nesta pasta. Execute npm run iniciar.");
    process.exit(1);
  }
  process.exit(0);
}

// Esta verificação roda antes da instalação. Só usa recursos do próprio Node.js.
const arquivos = [
  "package.json", "package-lock.json", "index.html",
  "vite.config.js", "postcss.config.js", "tailwind.config.js", "eslint.config.js",
  "src/App.jsx", "src/main.jsx", "src/index.css",
  "src/contexts/ThemeContext.jsx", "src/contexts/theme.js",
  "src/hooks/useTheme.js", "src/hooks/useRepositories.js",
  "src/services/api.js", "src/data/projects.js",
  "src/pages/Home.jsx", "src/pages/About.jsx", "src/pages/Projects.jsx",
  "src/pages/NotFound.jsx",
  "src/components/Layout.jsx", "src/components/Header.jsx", "src/components/Footer.jsx",
  "src/components/Button.jsx", "src/components/Card.jsx", "src/components/Icon.jsx",
  "src/components/ProjectCover.jsx", "src/components/Dice.jsx", "src/components/dice.css",
  "public/lunanda.svg", "public/capas/explorer.svg", "public/images/zoe-neon.png",
  "public/capas/compra-inteligente.png", "public/capas/techx-life.png",
  "public/fonts/ibm-plex-mono.woff2",
  "public/fonts/manrope.woff2", "public/fonts/newsreader.woff2", "tests/api.test.js",
];

const faltantes = arquivos.filter((arquivo) => {
  const info = statSync(arquivo, { throwIfNoEntry: false });
  return !info?.isFile() || info.size === 0;
});

if (faltantes.length) {
  console.error("Arquivos ausentes ou vazios na pasta " + process.cwd());
  for (const nome of faltantes) console.error("  - " + nome);
  console.error("Confira se os arquivos listados estão na pasta do projeto e se os nomes estão corretos.");
  process.exit(1);
}

console.log("Arquivos do projeto conferidos. Os dois hooks e o tema estão presentes.");
const [major, minor] = process.versions.node.split(".").map(Number);
const compativel = (major === 20 && minor >= 19) ||
  (major === 22 && minor >= 13) || major >= 24;
if (!compativel) {
  console.error("Node atual " + process.version + ". Use Node 22.13 ou superior da série 22, ou Node 24.");
  process.exit(1);
}
