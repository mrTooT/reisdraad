import type { MapLayout, MapPin } from "~/destinations/destination.types";

export interface MapPlace {
  id: string;
  name: string;
  pin: MapPin;
  highlighted?: boolean;
}

export interface CountryMapProps {
  /** De id van een bestemming, zoals "japan". */
  id: string;
  size: Pick<MapLayout, "width" | "height">;
  places: MapPlace[];
  /** Beschrijft de kaart voor wie hem niet ziet. */
  label: string;
}
