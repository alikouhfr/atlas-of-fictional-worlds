import type { RealmKey } from "../_types/realms";
import type { MapLabelFields } from "../_types/map";

export const realmByUniverse: Record<string, RealmKey> = {
  lotr: "middleearth",
  asoiaf: "icefire",
  "harry-potter": "hogwarts",
  "shadow-and-bone": "ravka"
};

export const readMapLabelProperties = (value: unknown): MapLabelFields => {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return { label: null, labelLon: null, labelLat: null };
  }
  const record = value as Record<string, unknown>;
  const label = typeof record["label"] === "string" ? record["label"] : null;
  const labelLon = typeof record["labelLon"] === "number" ? record["labelLon"] : null;
  const labelLat = typeof record["labelLat"] === "number" ? record["labelLat"] : null;
  return { label, labelLon, labelLat };
};
