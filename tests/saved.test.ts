import { describe, expect, it } from "vitest";
import { destinations } from "../app/destinations/index.server";
import { knownPlaces, safeReturn, setSaved } from "../app/saved/list";
import { readSaved, savedHeaders } from "../app/saved/saved.server";

describe("plekken bewaren", () => {
  it("voegt toe en haalt weg, zonder dubbele", () => {
    expect(setSaved([], "colombia/jardin", true)).toEqual(["colombia/jardin"]);
    expect(setSaved(["colombia/jardin"], "colombia/jardin", true)).toEqual(["colombia/jardin"]);
    expect(setSaved(["colombia/jardin"], "colombia/jardin", false)).toEqual([]);
  });
  it("negeert onzin en plekken die niet meer bestaan", () => {
    const value = ["colombia/jardin", "colombia/jardin", "mars/krater", 5, null];
    expect(knownPlaces(value, destinations)).toEqual(["colombia/jardin"]);
    expect(knownPlaces("colombia/jardin", destinations)).toEqual([]);
  });
  it("leest terug wat in de cookie is gezet", async () => {
    const { "Set-Cookie": header } = (await savedHeaders(["vietnam/con-dao"])) as Record<
      string,
      string
    >;
    const request = new Request("https://reisdraad.test/nl", {
      headers: { Cookie: header!.split(";")[0]! },
    });
    expect(await readSaved(request)).toEqual(["vietnam/con-dao"]);
    expect(await readSaved(new Request("https://reisdraad.test/nl"))).toEqual([]);
  });
  it("stuurt je nooit naar een andere site", () => {
    expect(safeReturn("/nl/quiz?climate=sun", "/nl")).toBe("/nl/quiz?climate=sun");
    for (const path of [
      "//kwaad.test",
      "https://kwaad.test",
      "/\\kwaad.test",
      "/nl//kwaad.test",
      null,
    ])
      expect(safeReturn(path, "/nl"), String(path)).toBe("/nl");
  });
});
