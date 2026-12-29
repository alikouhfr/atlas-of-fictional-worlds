"use client";

import type { LaneNodeProps } from "../_types/graph";

export const LaneNode = ({ data }: LaneNodeProps) => (
  <div className="atlas-lane-node pointer-events-none">
    <span className="font-nav text-[10px] font-medium uppercase tracking-[0.16em] text-muted">{data.label}</span>
  </div>
);
