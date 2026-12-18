import type { CSSProperties } from "react";
import { COUNTY_BORDERS, PROVINCE_OUTLINE } from "./mapPaths";
import { buildRoadNetwork, CITY, MAP_VIEWBOX } from "./roadNetwork";
import styles from "./HeroMap.module.css";

const { roads, towns } = buildRoadNetwork();

const delayStyle = (delay: number, duration?: number) =>
  ({
    "--delay": `${delay}s`,
    ...(duration !== undefined && { "--duration": `${duration}s` }),
  }) as CSSProperties;

export function HeroMap() {
  return (
    <button
      type="button"
      className={styles.map}
      data-radar-origin-x={CITY.x / MAP_VIEWBOX.width}
      data-radar-origin-y={CITY.y / MAP_VIEWBOX.height}
      data-radar-scale={1 / MAP_VIEWBOX.width}
      aria-label="Mapa województwa dolnośląskiego: drogi z Wrocławia do miast regionu odkrywane jak w algorytmie Dijkstry. Uruchom radar z Wrocławia."
    >
      <svg
        viewBox={`0 0 ${MAP_VIEWBOX.width} ${MAP_VIEWBOX.height}`}
        className={styles.svg}
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <path d={COUNTY_BORDERS} className={styles.counties} />
        <path d={PROVINCE_OUTLINE} className={styles.outline} />

        <g className={styles.roadBeds}>
          {roads.map((road) => (
            <path key={road.d} d={road.d} />
          ))}
        </g>
        <g className={styles.roads}>
          {roads.map((road) => (
            <path
              key={road.d}
              d={road.d}
              pathLength={1}
              style={delayStyle(road.delay, road.duration)}
            />
          ))}
        </g>

        <g className={styles.towns}>
          {towns.map((town) => (
            <circle
              key={town.name}
              cx={town.x}
              cy={town.y}
              r={6.5}
              style={delayStyle(town.delay)}
            />
          ))}
        </g>
        <g className={styles.townLabels}>
          {towns.map((town) => (
            <text
              key={town.name}
              x={town.labelX}
              y={town.labelY}
              textAnchor={town.anchor}
              style={delayStyle(town.delay)}
            >
              {town.name}
            </text>
          ))}
        </g>

        <circle cx={CITY.x} cy={CITY.y} r={9} className={styles.city} />
        <text x={441} y={211} className={styles.cityLabel}>
          {CITY.name}
        </text>
      </svg>
    </button>
  );
}
