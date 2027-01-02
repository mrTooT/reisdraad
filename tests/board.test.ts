import { describe, expect, it } from "vitest";
// @ts-expect-error gewoon JavaScript, draait zonder build in GitHub Actions
import { dependencies, plan } from "../scripts/board-plan.mjs";

const repo = "mrTooT/reisdraad";
const card = (number: number, status: string, extra: object = {}) => ({
  itemId: `item-${number}`,
  number,
  status,
  title: `Inspiratie ${String(number).padStart(2, "0")}: Test`,
  body: "## Afhankelijk van\n\nGeen\n",
  open: true,
  repository: repo,
  labels: [],
  hasOpenPullRequest: false,
  ...extra,
});
const needs = (names: string) => ({
  body: `Tekst\r\n\r\n## Afhankelijk van\r\n\r\n${names}\r\n\r\n## Opmerkingen\r\n\r\nx`,
});

describe("starten vanaf het bord", () => {
  it("leest afhankelijkheden", () => {
    expect(dependencies(needs("Inspiratie 01, Inspiratie 03").body)).toEqual([
      "Inspiratie 01",
      "Inspiratie 03",
    ]);
    expect(dependencies(card(1, "Ready").body)).toEqual([]);
  });
  it("start de bovenste story in Ready en laat Backlog met rust", () => {
    expect(plan([card(1, "Backlog"), card(5, "Ready"), card(3, "Ready")], repo).start.number).toBe(
      5,
    );
    expect(plan([card(1, "Backlog")], repo).start).toBeNull();
  });
  it("start niets zolang er een story bezig is", () => {
    expect(plan([card(1, "In progress"), card(2, "Ready")], repo).start).toBeNull();
  });
  it("verplaatst een story met pull request en start de volgende", () => {
    const result = plan(
      [card(1, "In progress", { hasOpenPullRequest: true }), card(2, "Ready")],
      repo,
    );
    expect(result.moves[0].to).toBe("In review");
    expect(result.start.number).toBe(2);
  });
  it("zet een story met een vraag terug in Backlog", () => {
    const result = plan([card(1, "In progress", { labels: ["needs-input"] })], repo);
    expect(result.moves[0].to).toBe("Backlog");
  });
  it("wacht op stories die nog open of onbekend zijn", () => {
    const blocked = card(4, "Ready", needs("Inspiratie 01"));
    expect(plan([card(1, "In review"), blocked], repo).start).toBeNull();
    expect(plan([blocked], repo).start).toBeNull();
    expect(plan([card(1, "Done", { open: false }), blocked], repo).start.number).toBe(4);
  });
  it("volgt werk dat buiten het bord is begonnen", () => {
    const started = plan([card(3, "Backlog"), card(4, "Ready")], repo, ["story/03-reisquiz"]);
    expect(started.moves.map(({ to }: { to: string }) => to)).toEqual(["In progress"]);
    expect(started.start).toBeNull();
    const reviewed = plan(
      [card(3, "Backlog", { hasOpenPullRequest: true }), card(4, "Ready")],
      repo,
      ["story/03-reisquiz"],
    );
    expect(reviewed.moves.map(({ to }: { to: string }) => to)).toEqual(["In review"]);
    expect(reviewed.start.number).toBe(4);
  });
  it("laat een story met een vraag in Backlog staan", () => {
    const asked = card(3, "Backlog", { labels: ["needs-input"] });
    expect(plan([asked], repo, ["story/03-reisquiz"]).moves).toEqual([]);
  });
  it("negeert kaarten uit een andere repo", () => {
    expect(plan([card(1, "Ready", { repository: "iemand/anders" })], repo).start).toBeNull();
  });
});
