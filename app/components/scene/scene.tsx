import styles from "./scene.module.css";
import type { SceneProps } from "./scene.types";
import colombia from "./svg/colombia.svg";
import japan from "./svg/japan.svg";
import vietnam from "./svg/vietnam.svg";

const images: Record<string, string> = { colombia, japan, vietnam };

/** Getekend landschap per bestemming: ochtendlicht met inktlijnen. Versiering, dus zonder beschrijving. */
export function Scene({ id, className = "" }: SceneProps) {
  return <img src={images[id]} alt="" className={`${styles.scene} ${className}`} />;
}
