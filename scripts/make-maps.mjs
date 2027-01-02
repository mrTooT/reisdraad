// Maakt de landkaarten (svg) en de plek van de spelden uit Natural Earth (publiek domein, via world-atlas).
// Nieuwe bestemming: voeg hem hieronder toe en draai `node scripts/make-maps.mjs`.
import { readFileSync, writeFileSync } from "node:fs";
import { feature } from "topojson-client";

const world = JSON.parse(
  readFileSync(new URL("../node_modules/world-atlas/countries-50m.json", import.meta.url)),
);
const countries = feature(world, world.objects.countries).features;

/** box: west, zuid, oost, noord. pins: lengte, breedte en de kant van de naam. */
const config = {
  japan: {
    country: "392",
    box: [125.5, 25.3, 148.5, 46],
    pins: {
      "iya-valley": [133.83, 33.87, "left"],
      shodoshima: [134.28, 34.48, "right"],
      "drift-ice": [144.27, 44.02, "left"],
    },
  },
  colombia: {
    country: "170",
    box: [-81.5, -5.3, -65.5, 13.5],
    pins: {
      jardin: [-75.82, 5.6, "right"],
      minca: [-74.12, 11.14, "right"],
      "puerto-narino": [-70.38, -3.77, "left"],
    },
  },
  vietnam: {
    country: "704",
    box: [99.5, 7.6, 114, 24],
    pins: {
      "pu-luong": [105.17, 20.45, "left"],
      "phong-nha": [106.28, 17.61, "right"],
      "con-dao": [106.61, 8.68, "right"],
    },
  },
};

const width = 400;
const round = (value) => Math.round(value * 10) / 10;

function makeMap({ country, box: [west, south, east, north], pins }) {
  // Lengtegraden smaller maken naar de breedtegraad in het midden, anders lijkt het land te breed.
  const squeeze = Math.cos((((south + north) / 2) * Math.PI) / 180);
  const scale = width / ((east - west) * squeeze);
  const project = ([lon, lat]) => [
    round((lon - west) * squeeze * scale),
    round((north - lat) * scale),
  ];
  const height = Math.round((north - south) * scale);
  const clamp = ([x, y]) => [
    Math.min(Math.max(x, -30), width + 30),
    Math.min(Math.max(y, -30), height + 30),
  ];
  const near = (ring) =>
    ring.some(
      ([lon, lat]) => lon > west - 4 && lon < east + 4 && lat > south - 4 && lat < north + 4,
    );
  const path = ({ geometry }) =>
    (geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates)
      .filter(([outer]) => near(outer))
      .flat()
      .map((ring) => {
        // Buiten beeld klemmen we vast op de rand: zelfde plaatje, veel kleiner bestand.
        const points = ring
          .map(project)
          .map(clamp)
          .filter(([x, y], index, all) => {
            const previous = all[index - 1];
            return !previous || Math.hypot(x - previous[0], y - previous[1]) > 1;
          });
        return points.length > 3 ? `M${points.map((point) => point.join(" ")).join("L")}Z` : "";
      })
      .join("");
  return {
    height,
    land: path(countries.find(({ id }) => id === country)),
    neighbours: countries
      .filter(({ id }) => id !== country)
      .map(path)
      .join(""),
    pins: Object.fromEntries(
      Object.entries(pins).map(([id, [lon, lat, side]]) => {
        const [x, y] = project([lon, lat]);
        // In procenten, zodat de spelden meeschalen met de afbeelding.
        return [id, { x: round((x / width) * 100), y: round((y / height) * 100), side }];
      }),
    ),
  };
}

const toSvg = ({
  height,
  land,
  neighbours,
}) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" stroke-linejoin="round">
  <defs>
    <path id="land" d="${land}"/>
    <path id="neighbours" d="${neighbours}"/>
  </defs>
  <rect width="${width}" height="${height}" fill="#8fb9c3"/>
${[
  [44, "#9cc3cb"],
  [28, "#adced3"],
  [14, "#c3dcdd"],
]
  .map(
    ([size, color]) => `  <g fill="none" stroke="${color}" stroke-width="${size}">
    <use href="#land"/>
    <use href="#neighbours"/>
  </g>`,
  )
  .join("\n")}
  <use href="#neighbours" fill="#e9c3a0" stroke="#b98a6b"/>
  <use href="#land" fill="#fff3d6" stroke="#12303a" stroke-width="2.5"/>
</svg>
`;

const maps = Object.entries(config).map(([id, map]) => [id, makeMap(map)]);
for (const [id, map] of maps) {
  writeFileSync(
    new URL(`../app/components/country-map/svg/${id}.svg`, import.meta.url),
    toSvg(map),
  );
}
const layout = Object.fromEntries(
  maps.map(([id, { height, pins }]) => [id, { width, height, pins }]),
);
writeFileSync(
  new URL("../app/destinations/map-layout.ts", import.meta.url),
  `// Gemaakt door scripts/make-maps.mjs. Niet met de hand aanpassen.
import type { MapLayout } from "./destination.types";

/** Maat van elke kaart, en de plek van de spelden in procenten. */
export const mapLayouts: Record<string, MapLayout> = ${JSON.stringify(layout, null, 2)};
`,
);
