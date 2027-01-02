import type { DestinationDetail } from "~/destinations/destination.types";
import type { Locale } from "~/i18n/config.types";

export interface RegionMonthsProps {
  region: DestinationDetail["regions"][number];
  locale: Locale;
}

export interface SourceLinksProps {
  /** Nummers van de bronnen onderaan de pagina. */
  ids: number[];
}
