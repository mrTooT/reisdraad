import type { z } from "zod";
import type { destinationSchema, monthReasons } from "./schema";
import type { toCard, toDetail } from "./view.server";

/** Volgt vanzelf uit de controle in schema.ts, dus hier hoef je niets dubbel bij te houden. */
export type Destination = z.infer<typeof destinationSchema>;
export type Region = Destination["regions"][number];
export type MonthRating = Region["months"][number];
export type MonthReason = (typeof monthReasons)[number];

/** Wat een pagina krijgt: al vertaald en zonder gegevens die hij niet nodig heeft. */
export type DestinationCard = ReturnType<typeof toCard>;
export type DestinationDetail = ReturnType<typeof toDetail>;

export interface MapPin {
  /** Vanaf links en vanaf boven, in procenten van de kaart. */
  x: number;
  y: number;
  /** Aan welke kant van de speld de naam staat. */
  side: "left" | "right";
}

export interface MapLayout {
  width: number;
  height: number;
  pins: Record<string, MapPin>;
}
