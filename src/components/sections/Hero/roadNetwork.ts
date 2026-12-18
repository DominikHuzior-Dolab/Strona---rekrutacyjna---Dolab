type Point = readonly [x: number, y: number, name: string];

const NODES = {
  W: [427.3, 216.5, "WROCŁAW"],
  L: [274.8, 189.2, "LEGNICA"],
  Wb: [296.2, 309.5, "WAŁBRZYCH"],
  JG: [200.5, 272.7, "JELENIA GÓRA"],
  G: [262.5, 63.0, "GŁOGÓW"],
  Lu: [281.7, 135.6, "LUBIN"],
  K: [360.4, 402.5, "KŁODZKO"],
  B: [171.9, 174.0, "BOLESŁAWIEC"],
  S: [331.7, 289.4, "ŚWIDNICA"],
} as const satisfies Record<string, Point>;

type NodeKey = keyof typeof NODES;

const EDGES: ReadonlyArray<readonly [NodeKey, NodeKey]> = [
  ["W", "L"], ["L", "B"], ["B", "JG"], ["L", "JG"], ["L", "Lu"], ["Lu", "G"], ["W", "S"],
  ["S", "Wb"], ["Wb", "JG"], ["W", "K"], ["Wb", "K"], ["L", "S"], ["W", "Lu"],
];

const LABEL_OFFSETS: Partial<Record<NodeKey, readonly [number, number, "start" | "middle" | "end"]>> = {
  L: [-10, -10, "end"],
  Lu: [-11, 4, "end"],
  B: [-11, 4, "end"],
  JG: [0, 21, "middle"],
  Wb: [0, 21, "middle"],
  K: [0, 21, "middle"],
  S: [11, -6, "start"],
};
const DEFAULT_LABEL = [11, 4, "start"] as const;

const SECONDS_PER_UNIT = 0.006;
const START_DELAY = 0.4;
const BEND = 0.12;

export const CITY = { x: NODES.W[0], y: NODES.W[1], name: NODES.W[2] };
export const MAP_VIEWBOX = { width: 600, height: 520 };

export type Road = { d: string; delay: number; duration: number };
export type Town = {
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  anchor: "start" | "middle" | "end";
  name: string;
  delay: number;
};

function distance(a: NodeKey, b: NodeKey): number {
  return Math.hypot(NODES[a][0] - NODES[b][0], NODES[a][1] - NODES[b][1]);
}

function shortestDistances(): Record<NodeKey, number> {
  const keys = Object.keys(NODES) as NodeKey[];
  const dist = Object.fromEntries(keys.map((k) => [k, Infinity])) as Record<NodeKey, number>;
  const done = new Set<NodeKey>();
  dist.W = 0;

  for (let i = 0; i < keys.length; i++) {
    let u: NodeKey | null = null;
    for (const k of keys) {
      if (!done.has(k) && (u === null || dist[k] < dist[u])) u = k;
    }
    if (u === null) break;
    done.add(u);
    for (const [a, b] of EDGES) {
      const v = a === u ? b : b === u ? a : null;
      if (v && !done.has(v) && dist[u] + distance(u, v) < dist[v]) {
        dist[v] = dist[u] + distance(u, v);
      }
    }
  }
  return dist;
}

function round(value: number): number {
  return Math.round(value * 100) / 100;
}

export function buildRoadNetwork(): { roads: Road[]; towns: Town[] } {
  const dist = shortestDistances();

  const roads = EDGES.map(([a, b], i) => {
    const [u, v] = dist[a] <= dist[b] ? [a, b] : [b, a];
    const [x1, y1] = NODES[u];
    const [x2, y2] = NODES[v];
    const side = i % 2 ? 1 : -1;
    const cx = (x1 + x2) / 2 - (y2 - y1) * BEND * side;
    const cy = (y1 + y2) / 2 + (x2 - x1) * BEND * side;
    return {
      d: `M${x1} ${y1} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${y2}`,
      delay: round(START_DELAY + dist[u] * SECONDS_PER_UNIT),
      duration: round(distance(u, v) * SECONDS_PER_UNIT),
    };
  });

  const towns = (Object.keys(NODES) as NodeKey[])
    .filter((k) => k !== "W")
    .map((k) => {
      const [dx, dy, anchor] = LABEL_OFFSETS[k] ?? DEFAULT_LABEL;
      const [x, y, name] = NODES[k];
      return {
        x,
        y,
        labelX: x + dx,
        labelY: y + dy,
        anchor,
        name,
        delay: round(START_DELAY + dist[k] * SECONDS_PER_UNIT),
      };
    });

  return { roads, towns };
}
