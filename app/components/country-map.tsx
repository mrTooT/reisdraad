import { mapWidth, type DestinationMap } from "~/destinations/maps";

const ink = "#12303a";

/** Echte landsgrenzen, met de bijzondere plekken als speld. De plekken staan ook als lijst op de pagina. */
export function CountryMap({
  map,
  label,
  places,
}: {
  map: DestinationMap;
  label: string;
  places: { id: string; name: string; highlighted?: boolean }[];
}) {
  return (
    <svg
      role="img"
      aria-label={label}
      className="country-map"
      viewBox={`0 0 ${mapWidth} ${map.height}`}
    >
      <rect width={mapWidth} height={map.height} fill="#8fb9c3" />
      {[
        [44, "#9cc3cb"],
        [28, "#adced3"],
        [14, "#c3dcdd"],
      ].map(([width, color]) => (
        <path
          key={width}
          d={map.land + map.neighbours}
          fill="none"
          stroke={color as string}
          strokeWidth={width}
          strokeLinejoin="round"
        />
      ))}
      <path d={map.neighbours} fill="#e9c3a0" stroke="#b98a6b" strokeWidth="1" />
      <path d={map.land} fill="#fff3d6" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
      {places.map(({ id, name, highlighted }) => {
        const pin = map.pins[id];
        if (!pin) return null;
        const left = pin.side === "left";
        return (
          <g key={id}>
            <circle
              cx={pin.x}
              cy={pin.y}
              r={highlighted ? 12 : 8}
              fill={highlighted ? "#ffc370" : "#e2603f"}
              stroke={ink}
              strokeWidth="2.5"
            />
            <text
              x={pin.x + (left ? -1 : 1) * (highlighted ? 19 : 14)}
              y={pin.y + 7}
              textAnchor={left ? "end" : "start"}
              className="map-label"
            >
              {name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
