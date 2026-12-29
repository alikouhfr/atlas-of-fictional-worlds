import { seedUniverses } from "./index";
import { validateSeed } from "./validateSeed";

const target = process.argv[2];
const seeds = target ? seedUniverses.filter((seed) => seed.slug === target) : seedUniverses;
if (seeds.length === 0) {
  console.error(`No seed found for "${target}". Use one of: ${seedUniverses.map((seed) => seed.slug).join(", ")}`);
  process.exit(1);
}
let failed = false;
for (const seed of seeds) {
  const errors = validateSeed(seed);
  if (errors.length === 0) {
    console.log(`${seed.slug}: ok (${seed.characters.length} characters, ${seed.locations.length} locations, ${seed.relationships.length} relations, ${seed.map.features.length} map features)`);
  } else {
    failed = true;
    console.error(`${seed.slug}: ${errors.length} error(s)`);
    for (const error of errors) console.error(`  - ${error}`);
  }
}
process.exit(failed ? 1 : 0);
