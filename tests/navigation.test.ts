import { describe, expect, it } from "vitest";
import { loader as detailLoader } from "../app/routes/destination";
import { loader as listLoader } from "../app/routes/destinations";

/** Bij klikken op een link vraagt de browser "/nl/bestemmingen.data" op. `url` is dan al opgeschoond. */
const args = (path: string, params: object) =>
  ({
    params,
    url: new URL(path, "https://reisdraad.test"),
    request: new Request(new URL(`${path}.data`, "https://reisdraad.test")),
  }) as never;

describe("naar een bestemming klikken", () => {
  it("werkt voor de lijst en voor een land", () => {
    expect(listLoader(args("/nl/bestemmingen", { locale: "nl" })).cards).toHaveLength(3);
    const { detail } = detailLoader(
      args("/nl/bestemmingen/vietnam", { locale: "nl", slug: "vietnam" }),
    );
    expect(detail.name).toBe("Vietnam");
  });
  it("geeft een 404 op het adres van een andere taal", () => {
    expect(() => listLoader(args("/nl/destinations", { locale: "nl" }))).toThrow();
  });
});
