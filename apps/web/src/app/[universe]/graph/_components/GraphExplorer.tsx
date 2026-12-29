"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Controls, MarkerType, ReactFlow, type Edge, type Node } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { ENTITY_TYPES, RELATION_KINDS, entityTypeMeta, relationKindLabels } from "@atlas/domain";
import type { GraphExplorerProps, FlowInstance, EntityNodeData, LaneNodeData, SelectedGraphConnection } from "../_types/graph";
import { graphLanes, layoutGraph } from "../_lib/graphLayout";
import { graphNodeTypes } from "../_lib/nodeTypes";
import { NODE_STYLE, NODE_WIDTH, TOP_OFFSET } from "../_lib/graphNodes";
import { useGraphUi } from "../_lib/graphUi";

export const GraphExplorer = ({
  universeSlug,
  nodes,
  edges,
  initialFocusId,
  palette
}: GraphExplorerProps) => {
  const selectedId = useGraphUi((state) => state.selectedId);
  const hiddenTypes = useGraphUi((state) => state.hiddenTypes);
  const relationKind = useGraphUi((state) => state.relationKind);
  const setSelected = useGraphUi((state) => state.setSelected);
  const toggleType = useGraphUi((state) => state.toggleType);
  const setRelationKind = useGraphUi((state) => state.setRelationKind);
  const resetFilters = useGraphUi((state) => state.resetFilters);

  const flowRef = useRef<FlowInstance | null>(null);
  const [flowReady, setFlowReady] = useState(false);

  useEffect(() => {
    useGraphUi.getState().resetFilters();
    useGraphUi.getState().setSelected(initialFocusId);
  }, [initialFocusId]);

  const positions = useMemo(() => layoutGraph(nodes), [nodes]);
  const selectedNode = nodes.find((node) => node.id === selectedId) ?? null;

  const visibleNodes = useMemo(
    () => nodes.filter((node) => !hiddenTypes.includes(node.type)),
    [nodes, hiddenTypes]
  );
  const visibleIds = useMemo(() => new Set(visibleNodes.map((node) => node.id)), [visibleNodes]);
  const visibleEdges = useMemo(
    () =>
      edges.filter(
        (edge) => visibleIds.has(edge.source) && visibleIds.has(edge.target) && (relationKind === "ALL" || edge.kind === relationKind)
      ),
    [edges, visibleIds, relationKind]
  );
  const neighborIds = useMemo(() => {
    const set = new Set<string>();
    if (!selectedId) return set;
    set.add(selectedId);
    for (const edge of visibleEdges) {
      if (edge.source === selectedId) set.add(edge.target);
      if (edge.target === selectedId) set.add(edge.source);
    }
    return set;
  }, [selectedId, visibleEdges]);

  const handleSelect = useCallback(
    (id: string) => {
      setSelected(id);
    },
    [setSelected]
  );

  const flowNodes = useMemo<Node[]>(() => {
    const lanes: Node[] = graphLanes.map((lane, index) => ({
      id: `lane-${lane.key}`,
      type: "lane",
      position: { x: index * 300 + 12, y: 20 },
      data: { label: lane.label } satisfies LaneNodeData,
      draggable: false,
      selectable: false,
      connectable: false,
      focusable: false
    }));
    const entities: Node[] = visibleNodes.map((node) => {
      const position = positions[node.id];
      return {
        id: node.id,
        type: "entity",
        position: { x: position?.x ?? 0, y: (position?.y ?? 0) + TOP_OFFSET },
        data: {
          nodeId: node.id,
          label: node.name,
          entityType: node.type,
          onSelect: handleSelect
        } satisfies EntityNodeData,
        style: NODE_STYLE,
        draggable: false,
        selectable: false,
        className:
          selectedId === null
            ? "atlas-flow-entity"
            : node.id === selectedId
              ? "atlas-flow-entity is-selected"
              : neighborIds.has(node.id)
                ? "atlas-flow-entity is-neighbor"
                : "atlas-flow-entity is-dimmed"
      };
    });
    return [...lanes, ...entities];
  }, [visibleNodes, positions, selectedId, neighborIds, handleSelect]);

  const flowEdges = useMemo<Edge[]>(() => {
    return visibleEdges.map((edge) => {
      const touches = selectedId !== null && (edge.source === selectedId || edge.target === selectedId);
      const dimmed = selectedId !== null && !touches;
      const color = touches ? palette.accent : palette.rule;
      return {
        id: edge.id,
        source: edge.source,
        target: edge.target,
        type: "default",
        style: {
          stroke: color,
          strokeWidth: touches ? 1.7 : 1,
          opacity: dimmed ? 0.18 : 0.65
        },
        markerEnd: { type: MarkerType.ArrowClosed, color, width: 12, height: 12 },
        label: touches ? edge.label : undefined,
        labelStyle: { fontFamily: "var(--font-plex-sans)", fontSize: 10, fill: palette.ink, fontWeight: 500 },
        labelBgStyle: { fill: palette.surface, fillOpacity: 0.94 },
        labelBgPadding: [4, 2],
        labelBgBorderRadius: 2
      };
    });
  }, [visibleEdges, selectedId, palette]);

  useEffect(() => {
    if (!selectedNode) {
      const url = new URL(window.location.href);
      if (url.searchParams.has("focus")) {
        url.searchParams.delete("focus");
        window.history.replaceState(null, "", url.toString());
      }
      return;
    }
    const focus = `${selectedNode.type}:${selectedNode.slug}`;
    const url = new URL(window.location.href);
    if (url.searchParams.get("focus") !== focus) {
      url.searchParams.set("focus", focus);
      window.history.replaceState(null, "", url.toString());
    }
  }, [selectedNode]);

  useEffect(() => {
    if (!flowReady) return;
    const instance = flowRef.current;
    if (!instance) return;
    const focusPosition = initialFocusId ? positions[initialFocusId] : undefined;
    if (initialFocusId && focusPosition) {
      instance.fitView({ padding: 0.2, duration: 0 });
      const timer = window.setTimeout(() => {
        instance.setCenter(focusPosition.x + NODE_WIDTH / 2, focusPosition.y + TOP_OFFSET + 26, {
          zoom: 1.05,
          duration: 450
        });
      }, 80);
      return () => window.clearTimeout(timer);
    }
    instance.fitView({ padding: 0.14, duration: 0 });
    return undefined;
  }, [flowReady, initialFocusId, positions]);

  const selectedConnections = useMemo(() => {
    if (!selectedNode) return [];
    return visibleEdges
      .filter((edge) => edge.source === selectedId || edge.target === selectedId)
      .map((edge) => {
        const outgoing = edge.source === selectedId;
        const otherId = outgoing ? edge.target : edge.source;
        const other = nodes.find((node) => node.id === otherId);
        return { edge, outgoing, other };
      })
      .filter((item): item is SelectedGraphConnection => Boolean(item.other));
  }, [selectedId, selectedNode, visibleEdges, nodes]);

  const resetAll = (): void => {
    resetFilters();
    setSelected(null);
    flowRef.current?.fitView({ padding: 0.14, duration: 350 });
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-rule pb-4">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Entity types">
          {ENTITY_TYPES.map((type) => {
            const on = !hiddenTypes.includes(type);
            return (
              <button
                key={type}
                type="button"
                aria-pressed={on}
                onClick={() => toggleType(type)}
                className={`rounded-[2px] border px-2.5 py-1.5 font-ui text-[10.5px] uppercase tracking-[0.1em] transition-colors ${
                  on
                    ? "border-rule-strong bg-surface text-ink"
                    : "border-dashed border-rule text-muted opacity-70 hover:opacity-100"
                }`}
              >
                {entityTypeMeta[type].label}
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="relation-kind" className="font-ui text-[10px] uppercase tracking-[0.14em] text-muted">
            Thread
          </label>
          <select
            id="relation-kind"
            value={relationKind}
            onChange={(event) => setRelationKind(event.target.value)}
            className="h-8 border border-rule-strong bg-surface px-2 font-ui text-[12px] text-ink"
          >
            <option value="ALL">All kinds</option>
            {RELATION_KINDS.map((kind) => (
              <option key={kind} value={kind}>
                {relationKindLabels[kind]}
              </option>
            ))}
          </select>
        </div>
        <div className="ml-auto flex flex-wrap items-center gap-4">
          <label htmlFor="graph-jump" className="sr-only">
            Jump to entry
          </label>
          <select
            id="graph-jump"
            value={selectedId ?? ""}
            onChange={(event) => {
              if (event.target.value) handleSelect(event.target.value);
            }}
            className="h-8 max-w-[200px] border border-rule-strong bg-surface px-2 font-ui text-[12px] text-ink"
          >
            <option value="">Jump to entry…</option>
            {[...visibleNodes]
              .sort((a, b) => a.name.localeCompare(b.name))
              .map((node) => (
                <option key={node.id} value={node.id}>
                  {node.name}
                </option>
              ))}
          </select>
          <button
            type="button"
            onClick={resetAll}
            className="font-ui text-[10.5px] uppercase tracking-[0.12em] text-ink underline decoration-rule-strong underline-offset-4 transition-colors hover:decoration-ink"
          >
            Reset view
          </button>
        </div>
      </div>

      <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.1em] text-muted" aria-live="polite">
        {visibleNodes.length} entries shown · {visibleEdges.length} threads shown
      </p>

      <div className="mt-4 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 xl:col-span-9">
          <div className="relative h-[clamp(540px,68vh,760px)] w-full overflow-hidden border border-rule-strong bg-surface">
            {visibleNodes.length === 0 ? (
              <div className="flex h-full items-center justify-center p-8 text-center">
                <p className="max-w-[40ch] font-ui text-[13px] leading-relaxed text-muted">
                  No entity types are switched on. Enable at least one type above to see the graph.
                </p>
              </div>
            ) : (
              <ReactFlow
                nodes={flowNodes}
                edges={flowEdges}
                nodeTypes={graphNodeTypes}
                onInit={(instance) => {
                  flowRef.current = instance as unknown as FlowInstance;
                  setFlowReady(true);
                }}
                fitView={false}
                minZoom={0.35}
                maxZoom={1.9}
                nodesDraggable={false}
                nodesConnectable={false}
                elementsSelectable={false}
                zoomOnScroll={false}
                zoomOnPinch
                panOnDrag
                proOptions={{ hideAttribution: true }}
              >
                <Controls showInteractive={false} position="bottom-left" />
              </ReactFlow>
            )}
          </div>
          <p className="mt-3 max-w-[72ch] font-ui text-[11.5px] leading-relaxed text-muted">
            Click an entry to follow its threads. Scroll stays with the page; use the controls to zoom and drag to pan.
            Lanes group entries by kind — edges cross between them.
          </p>
        </div>

        <aside className="lg:col-span-4 xl:col-span-3">
          <div className="atlas-section-head">
            <h2>Selected entry</h2>
            <span className="atlas-meta">{selectedConnections.length} threads</span>
          </div>
          <div aria-live="polite">
            {selectedNode ? (
              <>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  {entityTypeMeta[selectedNode.type].label}
                </p>
                <h3 className="mt-1.5 font-nav text-[24px] font-medium leading-tight text-ink">{selectedNode.name}</h3>
                <p className="mt-3 max-w-[34ch] font-body text-[18px] leading-[1.42] text-muted">{selectedNode.summary}</p>
                <Link
                  href={selectedNode.href}
                  className="atlas-link mt-4 inline-block font-ui text-[11.5px] uppercase tracking-[0.12em] text-ink"
                >
                  Open the entry →
                </Link>
                {selectedConnections.length > 0 ? (
                  <ul className="mt-6 border-t border-rule-strong">
                    {selectedConnections.slice(0, 14).map(({ edge, outgoing, other }) => (
                      <li key={edge.id} className="border-b border-rule py-2.5">
                        <p className="font-meta text-[9.5px] uppercase tracking-[0.12em] text-muted">
                          {relationKindLabels[edge.kind as keyof typeof relationKindLabels] ?? edge.kind} ·{" "}
                          {outgoing ? "toward" : "from"}
                        </p>
                        <button
                          type="button"
                          onClick={() => handleSelect(other.id)}
                          className="mt-0.5 block text-left font-nav text-[14.5px] font-medium leading-snug text-ink underline decoration-rule-strong underline-offset-2 transition-colors hover:text-accent"
                        >
                          {other.name}
                        </button>
                        <span className="mt-0.5 block font-ui text-[11.5px] leading-snug text-muted">{edge.label}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-6 font-ui text-[12.5px] text-muted">
                    No threads match the current filters for this entry.
                  </p>
                )}
              </>
            ) : (
              <p className="max-w-[32ch] font-ui text-[13px] leading-relaxed text-muted">
                Choose an entry on the graph, or use &ldquo;Jump to entry&rdquo; above, to read its note and follow its
                threads. You can also open the{" "}
                <Link href={`/${universeSlug}/map`} className="atlas-link text-ink">
                  map of this world
                </Link>
                .
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
