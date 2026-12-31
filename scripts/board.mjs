// Kijkt op het GitHub-bord en start Claude voor de bovenste story in Ready.
import { plan, statuses } from "./board-plan.mjs";

const env = (name) => {
  const value = process.env[name];
  if (!value) throw new Error(`${name} ontbreekt. Zie docs/NACHTTAAK.md`);
  return value;
};
const repository = env("GITHUB_REPOSITORY");
const owner = repository.split("/")[0];
const projectNumber = Number(env("PROJECT_NUMBER"));
const projectToken = env("PROJECT_TOKEN");
// Zonder deze twee werkt het bord bij, maar start Claude niet vanzelf.
const fireUrl = process.env.CLAUDE_FIRE_URL ? new URL(process.env.CLAUDE_FIRE_URL) : null;
const fireToken = process.env.CLAUDE_FIRE_TOKEN;
if (fireUrl && fireUrl.origin !== "https://api.anthropic.com") {
  throw new Error("CLAUDE_FIRE_URL klopt niet");
}

async function graphql(query, variables) {
  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${projectToken}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
  });
  const result = await response.json();
  if (!response.ok || result.errors) {
    throw new Error(`GitHub: ${response.status} ${JSON.stringify(result.errors ?? result.message)}`);
  }
  return result.data;
}

async function loadBoard() {
  const nodes = [];
  let project;
  let cursor = null;
  do {
    const data = await graphql(
      `query ($owner: String!, $number: Int!, $cursor: String) {
        user(login: $owner) {
          projectV2(number: $number) {
            id
            field(name: "Status") {
              ... on ProjectV2SingleSelectField { id options { id name } }
            }
            items(first: 50, after: $cursor) {
              pageInfo { hasNextPage endCursor }
              nodes {
                id
                fieldValueByName(name: "Status") {
                  ... on ProjectV2ItemFieldSingleSelectValue { name }
                }
                content {
                  ... on Issue {
                    number title body state
                    repository { nameWithOwner }
                    labels(first: 20) { nodes { name } }
                    closedByPullRequestsReferences(first: 10) { nodes { state } }
                  }
                }
              }
            }
          }
        }
      }`,
      { owner, number: projectNumber, cursor },
    );
    project = data.user?.projectV2;
    if (!project?.field) throw new Error(`Project ${projectNumber} of veld "Status" niet gevonden`);
    nodes.push(...project.items.nodes);
    cursor = project.items.pageInfo.hasNextPage ? project.items.pageInfo.endCursor : null;
  } while (cursor);

  const cards = nodes
    .filter(({ content }) => content?.number)
    .map(({ id, fieldValueByName, content }) => ({
      itemId: id,
      status: fieldValueByName?.name ?? null,
      number: content.number,
      title: content.title,
      body: content.body,
      open: content.state === "OPEN",
      repository: content.repository.nameWithOwner,
      labels: content.labels.nodes.map(({ name }) => name),
      hasOpenPullRequest: content.closedByPullRequestsReferences.nodes.some(
        ({ state }) => state === "OPEN",
      ),
    }));
  return { project, cards };
}

const { project, cards } = await loadBoard();

async function move(card, to) {
  const option = project.field.options.find(({ name }) => name === to);
  if (!option) throw new Error(`Kolom "${to}" bestaat niet op het bord`);
  await graphql(
    `mutation ($project: ID!, $item: ID!, $field: ID!, $option: String!) {
      updateProjectV2ItemFieldValue(input: {
        projectId: $project, itemId: $item, fieldId: $field
        value: { singleSelectOptionId: $option }
      }) { projectV2Item { id } }
    }`,
    { project: project.id, item: card.itemId, field: project.field.id, option: option.id },
  );
  console.log(`#${card.number} naar ${to}`);
}

async function loadBranches() {
  const response = await fetch(
    `https://api.github.com/repos/${repository}/git/matching-refs/heads/story/`,
    { headers: { Authorization: `Bearer ${env("GITHUB_TOKEN")}` } },
  );
  if (!response.ok) throw new Error(`Branches: ${response.status}`);
  return (await response.json()).map(({ ref }) => ref.replace("refs/heads/", ""));
}

async function removeNeedsInput(card) {
  const response = await fetch(
    `https://api.github.com/repos/${repository}/issues/${card.number}/labels/needs-input`,
    { method: "DELETE", headers: { Authorization: `Bearer ${env("GITHUB_TOKEN")}` } },
  );
  if (!response.ok && response.status !== 404) throw new Error(`Label: ${response.status}`);
}

const { moves, start, notes } = plan(cards, repository, await loadBranches());
for (const note of notes) console.log(note);
for (const { card, to } of moves) await move(card, to);

if (!start) {
  console.log("Niets te starten");
} else if (!fireUrl || !fireToken) {
  console.log(`#${start.number} staat klaar, maar automatisch starten is nog niet ingesteld`);
} else {
  if (start.labels.includes("needs-input")) await removeNeedsInput(start);
  // Eerst verplaatsen, zodat een volgende controle dezelfde story niet nog eens start.
  await move(start, statuses.inProgress);
  try {
    const response = await fetch(fireUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${fireToken}`,
        "anthropic-beta": "experimental-cc-routine-2026-04-01",
        "anthropic-version": "2023-06-01",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text: `Issue ${start.number}` }),
    });
    if (!response.ok) throw new Error(`Claude starten mislukt: ${response.status}`);
    console.log(`Claude is gestart met #${start.number}`);
  } catch (error) {
    await move(start, statuses.ready);
    throw error;
  }
}
