import styles from "./country-map.module.css";
import type { CountryMapProps } from "./country-map.types";
import colombia from "./svg/colombia.svg";
import japan from "./svg/japan.svg";
import vietnam from "./svg/vietnam.svg";

const images: Record<string, string> = { colombia, japan, vietnam };

/** Echte landsgrenzen, met de bijzondere plekken als speld. De plekken staan ook als lijst op de pagina. */
export function CountryMap({ id, size, places, label }: CountryMapProps) {
  return (
    <div role="img" aria-label={label} className={styles.map}>
      <img src={images[id]} alt="" {...size} className={styles.image} />
      {places.map(({ id, name, pin, highlighted }) => (
        // De plek komt uit de data, daarom staat alleen die hier en niet in de CSS.
        <span
          key={id}
          className={styles.pin}
          style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
          data-side={pin.side}
          data-highlighted={highlighted || undefined}
        >
          <span className={styles.name}>{name}</span>
        </span>
      ))}
    </div>
  );
}
