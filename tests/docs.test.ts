import { existsSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";

it("de rondleiding noemt alleen bestanden die bestaan", () => {
  const text = readFileSync("docs/CODE.md", "utf8");
  const paths = [...text.matchAll(/`(app\/[^`\s]+|tests)`/g)].map(([, path]) => path!);
  expect(paths.length).toBeGreaterThan(10);
  for (const path of paths) expect(existsSync(path), path).toBe(true);
});
