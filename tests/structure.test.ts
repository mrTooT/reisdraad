import { globSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const files = (pattern: string) => globSync(pattern).map((path) => path.replaceAll("\\", "/"));
const read = (path: string) => readFileSync(path, "utf8");

/** Opmaak, types en tekeningen hebben een eigen bestand. Zie CLAUDE.md. */
describe("scheiding van onderdelen", () => {
  it("een .tsx bevat geen svg en geen vormgeving", () => {
    for (const path of files("app/**/*.tsx")) {
      expect(read(path), path).not.toMatch(/<(svg|path|circle|rect|g)\b/);
      // Alleen een plek uit de data mag in style, zoals een speld op de kaart.
      expect(read(path), path).not.toMatch(/style=\{\{(?! left: `\$\{)/);
    }
  });
  it("types staan in een .types.ts", () => {
    for (const path of files("app/**/*.{ts,tsx}").filter((path) => !path.endsWith(".types.ts"))) {
      expect(read(path), path).not.toMatch(/^(export )?(interface \w|type \w+(<.*>)? =)/m);
      // Ook geen props die ter plekke worden uitgeschreven.
      expect(read(path), path).not.toMatch(
        /^(export )?(default )?function [A-Z]\w*\(\{[^)]*\}: \{/m,
      );
    }
  });
  it("elke klasse uit een CSS-module bestaat", () => {
    for (const path of files("app/**/*.module.css")) {
      const component = read(path.replace(".module.css", ".tsx"));
      const css = read(path).replace(/\/\*[^]*?\*\//g, "");
      const defined = new Set([...css.matchAll(/\.([a-zA-Z][\w-]*)/g)].map(([, name]) => name));
      const used = new Set([...component.matchAll(/styles\.(\w+)/g)].map(([, name]) => name));
      for (const name of used) expect(defined.has(name), `${path}: .${name}`).toBe(true);
      for (const name of defined) expect(used.has(name), `${path}: .${name} ongebruikt`).toBe(true);
    }
  });
});
