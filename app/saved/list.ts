import type { Destination } from "~/destinations/destination.types";

/** Een plek is uniek binnen een bestemming, dus we bewaren ze samen: "colombia/jardin". */
export function placeKey(destinationId: string, placeId: string): string {
  return `${destinationId}/${placeId}`;
}

/** Wat uit een cookie of formulier komt, kan oud of onzin zijn. Alleen plekken die we kennen blijven over. */
export function knownPlaces(value: unknown, destinations: Destination[]): string[] {
  if (!Array.isArray(value)) return [];
  const known = new Set(
    destinations.flatMap(({ id, places }) => places.map((place) => placeKey(id, place.id))),
  );
  return [...new Set(value)].filter((key) => known.has(key));
}

export function setSaved(saved: string[], key: string, save: boolean): string[] {
  const others = saved.filter((other) => other !== key);
  return save ? [...others, key] : others;
}

/** Alleen terug naar een pagina in deze app, nooit naar een andere site. */
export function safeReturn(path: unknown, fallback: string): string {
  return typeof path === "string" &&
    /^\/[a-z]{2}(\/[^\\]*)?(\?.*)?$/.test(path) &&
    !path.includes("//")
    ? path
    : fallback;
}
