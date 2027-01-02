import { createServer } from "vite";
import { expect, it } from "vitest";

/** De build en de ontwikkelserver zoeken bestanden anders op. Zo merken we het als alleen "npm run dev" stuk is. */
it("npm run dev kan elke pagina laden", async () => {
  const server = await createServer({
    server: { middlewareMode: true, ws: false },
    logLevel: "silent",
  });
  try {
    const { routes } = await server.ssrLoadModule("virtual:react-router/server-build");
    expect(Object.keys(routes).length).toBeGreaterThan(5);
  } finally {
    await server.close();
  }
}, 30_000);
