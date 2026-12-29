"use client";

import { Handle, Position } from "@xyflow/react";
import { entityTypeMeta } from "@atlas/domain";
import type { EntityNodeProps } from "../_types/graph";
import { entityColor } from "../_lib/entityColor";

export const EntityNode = ({ data }: EntityNodeProps) => (
  <div
    role="button"
    tabIndex={0}
    aria-pressed={false}
    onClick={() => data.onSelect(data.nodeId)}
    onKeyDown={(event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        data.onSelect(data.nodeId);
      }
    }}
    className="atlas-graph-node"
    style={{ borderLeftColor: entityColor(data.entityType) }}
  >
    <span className="block font-meta text-[9px] uppercase tracking-[0.14em] text-muted">
      {entityTypeMeta[data.entityType].label}
    </span>
    <span className="mt-0.5 block font-nav text-[15px] font-medium leading-[1.15] text-ink">{data.label}</span>
    <Handle type="target" position={Position.Left} className="atlas-graph-handle" isConnectable={false} />
    <Handle type="source" position={Position.Right} className="atlas-graph-handle" isConnectable={false} />
  </div>
);
