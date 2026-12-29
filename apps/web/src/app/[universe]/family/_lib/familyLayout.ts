import type { FamilyGuardianLink, FamilyLayout, FamilyPerson, FamilyPersonBox, FamilyUnion } from "../_types/family";

const NODE_WIDTH = 170;
const NODE_HEIGHT = 84;
const PARTNER_GAP = 22;
const CHILD_GAP = 14;
const ROOT_GAP = 56;
const ROW_GAP = 104;
const X_PAD = 44;
const Y_PAD = 32;

export const FAMILY_NODE_WIDTH = NODE_WIDTH;
export const FAMILY_NODE_HEIGHT = NODE_HEIGHT;

export const layoutFamily = (persons: FamilyPerson[], unions: FamilyUnion[]): FamilyLayout => {
  const personById = new Map(persons.map((person) => [person.id, person]));
  const parentUnionByPerson = new Map<string, FamilyUnion>();
  const partnerUnionByPerson = new Map<string, FamilyUnion>();

  for (const union of unions) {
    for (const partner of union.partners) {
      if (partnerUnionByPerson.has(partner)) {
        throw new Error(`Person ${partner} appears as a partner in more than one union.`);
      }
      partnerUnionByPerson.set(partner, union);
    }
    for (const child of union.children) {
      parentUnionByPerson.set(child, union);
    }
  }

  const generationCache = new Map<string, number>();
  const generationOf = (personId: string, trail: Set<string> = new Set()): number => {
    const cached = generationCache.get(personId);
    if (cached !== undefined) return cached;
    if (trail.has(personId)) return 0;
    trail.add(personId);
    const parentUnion = parentUnionByPerson.get(personId);
    if (!parentUnion) {
      generationCache.set(personId, 0);
      return 0;
    }
    const parents = parentUnion.partners.length > 0 ? parentUnion.partners : [personId];
    const value = Math.max(...parents.map((parent) => generationOf(parent, trail))) + 1;
    generationCache.set(personId, value);
    return value;
  };

  const unionGeneration = (union: FamilyUnion): number =>
    Math.max(...union.partners.map((partner) => generationOf(partner)));

  const blockWidthCache = new Map<string, number>();
  const unionWidth = (union: FamilyUnion): number => {
    const cached = blockWidthCache.get(union.id);
    if (cached !== undefined) return cached;
    const coupleWidth = union.partners.length * NODE_WIDTH + Math.max(0, union.partners.length - 1) * PARTNER_GAP;
    const childWidths = union.children.map((child) => childBlockWidth(child));
    const childrenWidth =
      childWidths.reduce((sum, width) => sum + width, 0) + Math.max(0, childWidths.length - 1) * CHILD_GAP;
    const width = Math.max(coupleWidth, childrenWidth);
    blockWidthCache.set(union.id, width);
    return width;
  };
  const childBlockWidth = (personId: string): number => {
    const union = partnerUnionByPerson.get(personId);
    if (!union) return NODE_WIDTH;
    return unionWidth(union);
  };
  const unionBlockWidth = unionWidth;

  const boxes = new Map<string, FamilyPersonBox>();
  const geometry = new Map<string, FamilyLayout["unions"][number]>();

  const placeUnion = (union: FamilyUnion, leftX: number): void => {
    const width = unionBlockWidth(union);
    const centerX = leftX + width / 2;
    const coupleWidth = union.partners.length * NODE_WIDTH + Math.max(0, union.partners.length - 1) * PARTNER_GAP;
    const gen = unionGeneration(union);
    const y = Y_PAD + gen * (NODE_HEIGHT + ROW_GAP);
    const partnerCenters: Array<{ id: string; x: number; y: number }> = [];
    let partnerLeft = centerX - coupleWidth / 2;
    for (const partner of union.partners) {
      const box: FamilyPersonBox = { id: partner, x: partnerLeft, y, width: NODE_WIDTH, height: NODE_HEIGHT, generation: gen };
      boxes.set(partner, box);
      partnerCenters.push({ id: partner, x: partnerLeft + NODE_WIDTH / 2, y: y + NODE_HEIGHT });
      partnerLeft += NODE_WIDTH + PARTNER_GAP;
    }

    const childWidths = union.children.map((child) => childBlockWidth(child));
    const childrenWidth =
      childWidths.reduce((sum, childWidth) => sum + childWidth, 0) + Math.max(0, childWidths.length - 1) * CHILD_GAP;
    let cursor = centerX - childrenWidth / 2;
    for (let index = 0; index < union.children.length; index += 1) {
      const child = union.children[index];
      const childWidth = childWidths[index];
      const childUnion = partnerUnionByPerson.get(child);
      if (childUnion) {
        placeUnion(childUnion, cursor);
      } else {
        const childGen = generationOf(child);
        const childBox: FamilyPersonBox = {
          id: child,
          x: cursor + (childWidth - NODE_WIDTH) / 2,
          y: Y_PAD + childGen * (NODE_HEIGHT + ROW_GAP),
          width: NODE_WIDTH,
          height: NODE_HEIGHT,
          generation: childGen
        };
        boxes.set(child, childBox);
      }
      cursor += childWidth + CHILD_GAP;
    }

    const anchorX = centerX;
    const partnerBottomY = y + NODE_HEIGHT;
    const busY = partnerBottomY + ROW_GAP * 0.42;
    const childPoints = union.children.map((child) => {
      const box = boxes.get(child);
      if (!box) throw new Error(`Child ${child} was not placed for union ${union.id}.`);
      return { id: child, x: box.x + box.width / 2, y: box.y };
    });

    geometry.set(union.id, {
      id: union.id,
      anchorX,
      partnerBottomY,
      busY,
      partnerCenters,
      children: childPoints,
      kind: union.kind ?? (union.partners.length > 1 ? "marriage" : "single"),
      label: union.label ?? null
    });
  };

  const rootUnions = unions.filter((union) => !union.partners.some((partner) => parentUnionByPerson.has(partner)));
  const rootPersons = persons.filter(
    (person) => !parentUnionByPerson.has(person.id) && !partnerUnionByPerson.has(person.id)
  );
  const rootBlocks: Array<{ width: number; place: (leftX: number) => void }> = [
    ...rootUnions.map((union) => ({
      width: unionBlockWidth(union),
      place: (leftX: number) => placeUnion(union, leftX)
    })),
    ...rootPersons.map((person) => ({
      width: NODE_WIDTH,
      place: (leftX: number) => {
        const gen = generationOf(person.id);
        boxes.set(person.id, {
          id: person.id,
          x: leftX + (NODE_WIDTH - NODE_WIDTH) / 2,
          y: Y_PAD + gen * (NODE_HEIGHT + ROW_GAP),
          width: NODE_WIDTH,
          height: NODE_HEIGHT,
          generation: gen
        });
      }
    }))
  ];

  const naturalWidth =
    rootBlocks.reduce((sum, block) => sum + block.width, 0) + Math.max(0, rootBlocks.length - 1) * ROOT_GAP;
  const contentWidth = Math.max(naturalWidth, 560);
  let cursorX = X_PAD + (contentWidth - naturalWidth) / 2;
  for (const block of rootBlocks) {
    block.place(cursorX);
    cursorX += block.width + ROOT_GAP;
  }

  // Any person not reached through a root (for example a child listed before an owning union) is placed at the end.
  let maxGeneration = 0;
  for (const person of persons) {
    const box = boxes.get(person.id);
    if (!box) {
      const gen = generationOf(person.id);
      const extraX = X_PAD;
      const extraY = Y_PAD + gen * (NODE_HEIGHT + ROW_GAP);
      boxes.set(person.id, { id: person.id, x: extraX, y: extraY, width: NODE_WIDTH, height: NODE_HEIGHT, generation: gen });
    }
    maxGeneration = Math.max(maxGeneration, boxes.get(person.id)?.generation ?? 0);
  }

  // Verify every partner has both a box and its union was rendered.
  for (const union of unions) {
    for (const partner of union.partners) {
      if (!boxes.has(partner)) throw new Error(`Person ${partner} missing from family tree layout.`);
      if (!personById.has(partner)) throw new Error(`Unknown partner ${partner} in union ${union.id}.`);
    }
    for (const child of union.children) {
      if (!boxes.has(child)) throw new Error(`Person ${child} missing from family tree layout.`);
      if (!personById.has(child)) throw new Error(`Unknown child ${child} in union ${union.id}.`);
    }
  }

  return {
    width: Math.ceil(X_PAD * 2 + contentWidth),
    height: Math.ceil(Y_PAD * 2 + (maxGeneration + 1) * NODE_HEIGHT + maxGeneration * ROW_GAP),
    persons: Object.fromEntries(boxes.entries()),
    unions: [...geometry.values()]
  };
};

export const guardianPath = (
  from: { x: number; y: number; width: number; height: number },
  to: { x: number; y: number; width: number; height: number },
  offset: number
): string => {
  const x1 = from.x + from.width;
  const y1 = from.y + from.height / 2;
  const x2 = to.x;
  const y2 = to.y + to.height / 2;
  const dx = Math.max(40, Math.abs(x2 - x1) * 0.55);
  return `M ${x1} ${y1} C ${x1 + dx} ${y1 + offset}, ${x2 - dx} ${y2 + offset}, ${x2} ${y2}`;
};

export const guardianLinksFor = (guardians: FamilyGuardianLink[] | undefined): FamilyGuardianLink[] => guardians ?? [];
