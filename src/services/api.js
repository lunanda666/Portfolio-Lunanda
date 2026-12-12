export const githubUser = "lunanda666";
export const githubProfile = `https://github.com/${githubUser}`;
const endpoint = `https://api.github.com/users/${githubUser}/repos?sort=updated&per_page=12`;

export async function fetchRepositories(signal) {
  let response;
  try {
    response = await fetch(endpoint, {
      signal,
      headers: { Accept: "application/vnd.github+json" },
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new Error("Não consegui acessar o GitHub. Confira sua conexão e tente novamente.", { cause: error });
  }

  if (response.status === 404) throw new Error("O perfil não foi encontrado no GitHub.");
  if (response.status === 429 ||
    (response.status === 403 && response.headers.get("x-ratelimit-remaining") === "0")) {
    throw new Error("O GitHub limitou as consultas por um tempo. Tente novamente mais tarde.");
  }
  if (!response.ok) throw new Error(`O GitHub retornou o erro ${response.status}. Tente novamente.`);

  const data = await response.json().catch(() => null);
  if (!Array.isArray(data)) throw new Error("O GitHub enviou uma resposta inesperada.");

  // Só criamos links para repositórios públicos deste perfil.
  return data.filter((repo) =>
    repo && !repo.private && repo.id && typeof repo.name === "string" &&
    repo.html_url === `${githubProfile}/${repo.name}` &&
    /^[\w.-]+$/.test(repo.name)
  );
}
