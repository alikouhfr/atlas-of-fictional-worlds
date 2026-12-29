import type { EntityType } from "@atlas/domain";
import type { GraphEdge, GraphNode } from "@/features/atlas";

export type EntityNodeData = {
  nodeId: string;
  label: string;
  entityType: EntityType;
  onSelect: (id: string) => void;
};

export type EntityNodeProps = {
  data: EntityNodeData;
};

export type LaneNodeData = {
  label: string;
};

export type LaneNodeProps = {
  data: LaneNodeData;
};

export type FlowInstance = {
  fitView: (options?: { padding?: number; duration?: number }) => void;
  setCenter: (x: number, y: number, options?: { zoom?: number; duration?: number }) => void;
};

export type GraphExplorerProps = {
  universeSlug: string;
  nodes: GraphNode[];
  edges: GraphEdge[];
  initialFocusId: string | null;
  palette: { accent: string; rule: string; surface: string; ink: string };
};

export type GraphNodeInput = {
  id: string;
  type: EntityType;
  name: string;
  slug: string;
};

export type GraphPosition = {
  x: number;
  y: number;
  lane: number;
};

export type GraphUiState = {
  selectedId: string | null;
  hiddenTypes: EntityType[];
  relationKind: string;
  setSelected: (id: string | null) => void;
  toggleType: (type: EntityType) => void;
  setRelationKind: (kind: string) => void;
  resetFilters: () => void;
};

export type GraphLane = {
  key: string;
  label: string;
  types: EntityType[];
};

export type SelectedGraphConnection = {
  edge: GraphEdge;
  outgoing: boolean;
  other: GraphNode;
};
