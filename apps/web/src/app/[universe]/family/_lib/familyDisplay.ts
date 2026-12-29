export const wrapFamilyName = (name: string): string[] => {
  const words = name.split(" ");
  if (words.length === 1) return [name];
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    if (!current) {
      current = word;
    } else if (`${current} ${word}`.length <= 17) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  if (lines.length <= 2) return lines;
  return [lines[0], `${lines.slice(1).join(" ")}`];
};

export const shortenFamilyText = (value: string, limit: number): string =>
  value.length <= limit ? value : `${value.slice(0, limit - 1).trimEnd()}…`;

export const familyTreeRoman = ["I", "II", "III", "IV", "V"];
