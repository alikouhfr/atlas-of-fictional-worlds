"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import type { FamilyPerson, FamilyTreeExplorerProps } from "../_types/family";
import { familyTreeRoman, shortenFamilyText, wrapFamilyName } from "../_lib/familyDisplay";
import { guardianPath, layoutFamily } from "../_lib/familyLayout";

export const FamilyTreeExplorer = ({ tree, index }: FamilyTreeExplorerProps) => {
  const layout = useMemo(() => layoutFamily(tree.persons, tree.unions), [tree]);
  const defaultPerson = useMemo(
    () => tree.persons.find((person) => person.emphasis) ?? tree.persons[0],
    [tree]
  );
  const [selectedId, setSelectedId] = useState<string>(defaultPerson?.id ?? "");
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const selected = tree.persons.find((person) => person.id === selectedId) ?? defaultPerson;
  const selectedBox = selected ? layout.persons[selected.id] : null;

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const center = (): void => {
      if (viewport.scrollWidth > viewport.clientWidth + 2) {
        viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
      }
    };
    center();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(center);
    observer?.observe(viewport);
    return () => observer?.disconnect();
  }, [tree.id]);

  const selectPerson = (person: FamilyPerson): void => {
    setSelectedId(person.id);
  };

  const minPhoneWidth = Math.min(Math.max(layout.width, 760), 1080);
  const innerStyle = {
    "--tree-max": `${Math.max(layout.width, 560)}px`,
    "--tree-min": `${minPhoneWidth}px`
  } as CSSProperties;

  return (
    <section id={`tree-${tree.id}`} className="scroll-mt-4 border-t border-rule-strong pt-6" aria-labelledby={`tree-title-${tree.id}`}>
      <div className="grid gap-4 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">{tree.kicker}</p>
          <h2 id={`tree-title-${tree.id}`} className="atlas-h2 mt-2 text-ink">
            {tree.title}
          </h2>
        </div>
        <p className="max-w-[44ch] font-editorial text-[17px] italic leading-[1.45] text-muted md:col-span-4 md:justify-self-end">
          {tree.blurb}
        </p>
      </div>

      <div
        ref={viewportRef}
        className="family-tree-viewport mt-6 border border-rule bg-surface"
        aria-label={`${tree.title}, family tree graph`}
      >
        <div className="family-tree-inner" style={innerStyle}>
          <svg
            viewBox={`0 0 ${layout.width} ${layout.height}`}
            className="family-tree-svg"
            role="group"
            aria-label={`${tree.title}: ${tree.persons.length} people and ${tree.unions.length} unions`}
          >
            <g className="family-edges" aria-hidden>
              {layout.unions.map((union) => {
                const lit = selected ? union.partnerCenters.some((partner) => partner.id === selected.id) || union.children.some((child) => child.id === selected.id) : false;
                const childXs = union.children.map((child) => child.x);
                const minX = Math.min(union.anchorX, ...childXs);
                const maxX = Math.max(union.anchorX, ...childXs);
                const hasChildren = union.children.length > 0;
                return (
                  <g key={union.id} className={`family-union-edge ${lit ? "is-lit" : ""}`}>
                    {union.partnerCenters.length === 2 ? (
                      <line
                        x1={union.partnerCenters[0].x}
                        y1={union.partnerBottomY}
                        x2={union.partnerCenters[1].x}
                        y2={union.partnerBottomY}
                      />
                    ) : null}
                    <path
                      d={`M ${union.anchorX - 4.5} ${union.partnerBottomY} L ${union.anchorX} ${union.partnerBottomY - 4.5} L ${union.anchorX + 4.5} ${union.partnerBottomY} L ${union.anchorX} ${union.partnerBottomY + 4.5} Z`}
                      className="family-union-diamond"
                    />
                    {hasChildren ? (
                      <>
                        <path
                          d={`M ${union.anchorX} ${union.partnerBottomY + 5} V ${union.busY} M ${minX} ${union.busY} H ${maxX}`}
                          className={union.kind === "single" ? "is-single" : ""}
                        />
                        {union.children.map((child) => (
                          <path key={child.id} d={`M ${child.x} ${union.busY} V ${child.y}`} />
                        ))}
                      </>
                    ) : null}
                    {union.label ? (
                      <text x={union.anchorX + 11} y={union.partnerBottomY + 17} className="family-union-label">
                        {union.label}
                      </text>
                    ) : null}
                  </g>
                );
              })}
              {tree.guardians?.map((link, linkIndex) => {
                const fromBox = layout.persons[link.from];
                const toBox = layout.persons[link.to];
                if (!fromBox || !toBox) return null;
                const lit = selected ? selected.id === link.from || selected.id === link.to : false;
                return (
                  <g key={link.id} className={`family-guardian-edge ${lit ? "is-lit" : ""}`}>
                    <path d={guardianPath(fromBox, toBox, 14 + linkIndex * 10)} />
                    <text x={fromBox.x + fromBox.width + 10} y={fromBox.y + 16} className="family-guardian-label">
                      {link.label}
                    </text>
                  </g>
                );
              })}
            </g>

            <g>
              {tree.persons.map((person) => {
                const box = layout.persons[person.id];
                if (!box) return null;
                const isSelected = person.id === selectedId;
                const lines = wrapFamilyName(person.name);
                const nameYs = lines.length === 1 ? [48] : [38, 56];
                return (
                  <g
                    key={person.id}
                    transform={`translate(${box.x} ${box.y})`}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected}
                    aria-label={`${person.name}${person.role ? `, ${person.role}` : ""}`}
                    className={`family-node ${isSelected ? "is-selected" : ""} ${person.emphasis ? "is-emphasis" : ""}`}
                    onClick={() => selectPerson(person)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        selectPerson(person);
                      }
                    }}
                  >
                    <rect width={box.width} height={box.height} className="family-node-card" />
                    <rect width={3} height={box.height} className="family-node-spine" />
                    {person.role ? (
                      <text x={13} y={17} className="family-node-role">
                        {shortenFamilyText(person.role, 29)}
                      </text>
                    ) : null}
                    {lines.map((line, lineIndex) => (
                      <text key={line} x={13} y={nameYs[lineIndex]} className="family-node-name">
                        {line}
                      </text>
                    ))}
                    {person.dates ? (
                      <text x={13} y={76} className="family-node-dates">
                        {shortenFamilyText(person.dates, 29)}
                      </text>
                    ) : null}
                  </g>
                );
              })}
            </g>
          </svg>
        </div>
      </div>

      <p className="family-tree-scroll-hint mt-2 font-ui text-[11px] italic text-muted">
        Drag or scroll the plate sideways to read the whole tree.
      </p>

      <div className="family-tree-detail mt-4 grid gap-4 border-y border-rule py-4 md:grid-cols-12">
        <div className="md:col-span-3">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">Selected person</p>
          {selected ? (
            <>
              <h3 className="mt-1.5 font-nav text-[22px] font-medium leading-tight text-ink">{selected.name}</h3>
              {selected.role ? <p className="mt-1 font-ui text-[11.5px] uppercase tracking-[0.1em] text-muted">{selected.role}</p> : null}
              {selected.dates ? <p className="mt-1 font-mono text-[10px] text-muted">{selected.dates}</p> : null}
            </>
          ) : null}
        </div>
        <div className="md:col-span-7">
          {selected?.note ? <p className="max-w-[66ch] font-body text-[17px] leading-[1.5] text-muted">{selected.note}</p> : null}
          {selected?.href ? (
            <Link href={selected.href} className="atlas-link mt-3 inline-block font-ui text-[11px] uppercase tracking-[0.12em] text-ink">
              Open the full entry →
            </Link>
          ) : null}
        </div>
        <div className="md:col-span-2">
          <p className="font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.12em] text-muted">
            {familyTreeRoman[index] ?? index + 1} · {tree.persons.length} names
            <br />
            {tree.unions.length} {tree.unions.length === 1 ? "union" : "unions"}
          </p>
          <p className="mt-2 font-ui text-[11px] leading-relaxed text-muted">
            {selectedBox ? `Generation ${selectedBox.generation + 1}` : "Choose a card to read its note."}
          </p>
        </div>
      </div>

      {tree.footnote ? (
        <aside className="mt-4 max-w-[76ch] border-l-2 border-rule-strong pl-4">
          <p className="atlas-eyebrow">Reading this stemma</p>
          <p className="mt-1.5 font-editorial text-[16px] italic leading-[1.5] text-muted">{tree.footnote}</p>
        </aside>
      ) : null}
    </section>
  );
};
