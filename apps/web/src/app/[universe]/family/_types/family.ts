export type FamilyPerson = {
  id: string;
  name: string;
  role?: string;
  dates?: string;
  note?: string;
  href?: string;
  emphasis?: boolean;
};

export type FamilyUnionKind = "marriage" | "single";

export type FamilyUnion = {
  id: string;
  partners: string[];
  children: string[];
  kind?: FamilyUnionKind;
  label?: string;
};

export type FamilyGuardianLink = {
  id: string;
  from: string;
  to: string;
  label: string;
};

export type FamilyTree = {
  id: string;
  kicker: string;
  title: string;
  blurb: string;
  persons: FamilyPerson[];
  unions: FamilyUnion[];
  guardians?: FamilyGuardianLink[];
  footnote?: string;
};

export type UniverseFamily = {
  intro: string;
  trees: FamilyTree[];
};

export type FamilyPersonBox = {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  generation: number;
};

export type FamilyUnionGeometry = {
  id: string;
  anchorX: number;
  partnerBottomY: number;
  busY: number;
  partnerCenters: Array<{ id: string; x: number; y: number }>;
  children: Array<{ id: string; x: number; y: number }>;
  kind: FamilyUnionKind;
  label: string | null;
};

export type FamilyLayout = {
  width: number;
  height: number;
  persons: Record<string, FamilyPersonBox>;
  unions: FamilyUnionGeometry[];
};

export type FamilyTreeExplorerProps = {
  tree: FamilyTree;
  index: number;
};
