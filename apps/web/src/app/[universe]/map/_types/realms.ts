export type RealmPlace = {
  name: string;
  at: [number, number];
  min: number;
  info: string;
  branch: boolean;
};

export type RealmSheet = {
  id: string;
  sheet: number;
  name: string;
  kicker: string;
  intro: string;
  tileBase: string;
};

export type RealmWorld = {
  key: string;
  title: string;
  sheets: RealmSheet[];
};

export type RealmsData = {
  worlds: Record<string, RealmWorld>;
  labels: Record<string, RealmPlace[][]>;
};

export type RealmKey = "hogwarts" | "middleearth" | "icefire" | "ravka";
