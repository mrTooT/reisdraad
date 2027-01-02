// Gemaakt door scripts/make-maps.mjs. Niet met de hand aanpassen.
import type { MapLayout } from "./destination.types";

/** Maat van elke kaart, en de plek van de spelden in procenten. */
export const mapLayouts: Record<string, MapLayout> = {
  japan: {
    width: 400,
    height: 443,
    pins: {
      "iya-valley": {
        x: 36.2,
        y: 58.6,
        side: "left",
      },
      shodoshima: {
        x: 38.2,
        y: 55.7,
        side: "right",
      },
      "drift-ice": {
        x: 81.6,
        y: 9.6,
        side: "left",
      },
    },
  },
  colombia: {
    width: 400,
    height: 471,
    pins: {
      jardin: {
        x: 35.5,
        y: 42,
        side: "right",
      },
      minca: {
        x: 46.1,
        y: 12.6,
        side: "right",
      },
      "puerto-narino": {
        x: 69.5,
        y: 91.9,
        side: "left",
      },
    },
  },
  vietnam: {
    width: 400,
    height: 470,
    pins: {
      "pu-luong": {
        x: 39.1,
        y: 21.7,
        side: "left",
      },
      "phong-nha": {
        x: 46.8,
        y: 39,
        side: "right",
      },
      "con-dao": {
        x: 49,
        y: 93.4,
        side: "right",
      },
    },
  },
};
