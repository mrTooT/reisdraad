/** @typedef {{ itemId: string, status: string | null, number: number, title: string, body: string, open: boolean, repository: string, labels: string[], hasOpenPullRequest: boolean }} Card */

export const statuses = {
  backlog: "Backlog",
  ready: "Ready",
  inProgress: "In progress",
  inReview: "In review",
};

/** Leest regels als "Inspiratie 01, Inspiratie 03" onder "## Afhankelijk van". */
export function dependencies(body) {
  const section = body.replaceAll("\r", "").match(/^## Afhankelijk van\n+([^#]*)/m)?.[1] ?? "";
  return section
    .split(/,|\n| en /)
    .map((name) => name.trim())
    .filter((name) => name !== "" && name !== "Geen");
}

/** Namen van stories die nog niet af zijn. Een onbekende naam telt als niet af. */
export function blockers(card, cards) {
  return dependencies(card.body).filter((name) => {
    const match = cards.find(({ title }) => title === name || title.startsWith(`${name}:`));
    return !match || match.open;
  });
}

/**
 * Bepaalt wat er moet gebeuren. Er is steeds hooguit een story tegelijk bezig.
 * @param {Card[]} cards in de volgorde van het bord
 */
export function plan(cards, repository) {
  const own = cards.filter((card) => card.repository.toLowerCase() === repository.toLowerCase());
  const moves = [];
  const notes = [];
  let busy = false;

  for (const card of own.filter(({ status, open }) => status === statuses.inProgress && open)) {
    if (card.hasOpenPullRequest) moves.push({ card, to: statuses.inReview });
    else if (card.labels.includes("needs-input")) moves.push({ card, to: statuses.backlog });
    else {
      busy = true;
      notes.push(`#${card.number} is nog bezig`);
    }
  }
  if (busy) return { moves, start: null, notes };

  for (const card of own.filter(({ status, open }) => status === statuses.ready && open)) {
    const waiting = blockers(card, own);
    if (waiting.length > 0) notes.push(`#${card.number} wacht op ${waiting.join(", ")}`);
    else if (card.hasOpenPullRequest) notes.push(`#${card.number} heeft al een pull request`);
    else return { moves, start: card, notes };
  }
  return { moves, start: null, notes };
}
