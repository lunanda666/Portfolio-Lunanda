import test from "node:test";
import assert from "node:assert/strict";
import { fetchRepositories, githubProfile } from "../src/services/api.js";

const repo = { id: 1, name: "projeto", html_url: `${githubProfile}/projeto`, private: false };

test("consulta o perfil de Lunanda e preserva links válidos", async (t) => {
  t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(new URL(url).pathname, "/users/lunanda666/repos");
    assert.equal(new URL(url).searchParams.get("sort"), "updated");
    assert.equal(options.headers.Accept, "application/vnd.github+json");
    return Response.json([repo, null, { ...repo, private: true }, { ...repo, html_url: "https://example.com/" }]);
  });
  assert.deepEqual(await fetchRepositories(), [repo]);
});

test("aceita resposta vazia", async (t) => {
  t.mock.method(globalThis, "fetch", async () => Response.json([]));
  assert.deepEqual(await fetchRepositories(), []);
});

for (const [status, message] of [[404, /perfil/], [429, /limitou/], [500, /500/]]) {
  test(`mostra mensagem útil para HTTP ${status}`, async (t) => {
    t.mock.method(globalThis, "fetch", async () => new Response(null, { status }));
    await assert.rejects(fetchRepositories(), message);
  });
}

test("reconhece limite esgotado com HTTP 403", async (t) => {
  t.mock.method(globalThis, "fetch", async () => new Response(null, {
    status: 403, headers: { "x-ratelimit-remaining": "0" },
  }));
  await assert.rejects(fetchRepositories(), /limitou/);
});

test("detecta erro de conexão", async (t) => {
  t.mock.method(globalThis, "fetch", async () => { throw new TypeError("offline"); });
  await assert.rejects(fetchRepositories(), /conexão/);
});

test("rejeita retorno fora do formato esperado", async (t) => {
  t.mock.method(globalThis, "fetch", async () => new Response("<html>"));
  await assert.rejects(fetchRepositories(), /inesperada/);
});

test("repassa o sinal de cancelamento ao fetch", async (t) => {
  const controller = new AbortController();
  controller.abort();
  t.mock.method(globalThis, "fetch", async (url, { signal }) => signal.throwIfAborted());
  await assert.rejects(fetchRepositories(controller.signal), { name: "AbortError" });
});
