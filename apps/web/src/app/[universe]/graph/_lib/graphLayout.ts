import type { EntityType } from "@atlas/domain";
import type { GraphLane, GraphNodeInput, GraphPosition } from "../_types/graph";

export const graphLanes: GraphLane[] = [
  { key: "people", label: "People", types: ["CHARACTER"] },
  { key: "places", label: "Powers & places", types: ["FACTION", "LOCATION"] },
  { key: "events", label: "Events", types: ["EVENT", "ERA"] },
  { key: "lore", label: "Objects & lore", types: ["ARTIFACT", "SPECIES", "STORY"] }
];

const laneIndexForType = (type: EntityType): number => {
  const index = graphLanes.findIndex((lane) => lane.types.includes(type));
  return index === -1 ? graphLanes.length - 1 : index;
};

export const laneOfType = laneIndexForType;

const LANE_WIDTH = 300;
const ROW_HEIGHT = 76;

export const layoutGraph = (nodes: GraphNodeInput[]): Record<string, GraphPosition> => {
  const grouped: GraphNodeInput[][] = graphLanes.map(() => []);
  for (const node of nodes) {
    grouped[laneIndexForType(node.type)].push(node);
  }
  const maxRows = Math.max(...grouped.map((items) => items.length), 1);
  const positions: Record<string, GraphPosition> = {};
  grouped.forEach((items, lane) => {
    const offset = Math.floor(((maxRows - items.length) * ROW_HEIGHT) / 2);
    items.forEach((item, row) => {
      positions[item.id] = { x: lane * LANE_WIDTH, y: offset + row * ROW_HEIGHT, lane };
    });
  });
  return positions;
};
