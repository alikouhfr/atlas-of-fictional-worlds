import { lotr } from "./lotr";
import { asoiaf } from "./asoiaf";
import { harryPotter } from "./harryPotter";
import { shadowAndBone } from "./shadowAndBone";
import type { SeedUniverse } from "./types";

export const seedUniverses: SeedUniverse[] = [lotr, asoiaf, harryPotter, shadowAndBone];
export type { SeedUniverse };
