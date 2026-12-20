export const randomInt = (min: number, max: number): number =>
  min + Math.floor(Math.random() * (max - min + 1));

export const pick = <T>(items: T[]): T =>
  items[Math.floor(Math.random() * items.length)];

export const pad2 = (n: number): string => String(n).padStart(2, "0");

export const swissFormat = (n: number): string =>
  String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "'");

export const extractNumbers = (value: string): number[] =>
  (value.match(/\d+/g) || []).map(Number);

export function parseTime(value: string): [number, number] | null {
  const matches = value.match(/\d+/g);
  if (!matches) return null;
  if (matches.length >= 2) return [Number(matches[0]), Number(matches[1])];
  const digits = matches[0];
  return digits.length <= 2
    ? [Number(digits), 0]
    : [Number(digits.slice(0, -2)), Number(digits.slice(-2))];
}

const BC_PATTERN = /\b(?:v\.?\s*chr\.?|vor\s*christus|bc)(?![\w.])/i;
const AD_PATTERN = /\b(?:n\.?\s*chr\.?|nach\s*christus|ad)(?![\w.])/i;

/** Reads a year (or the nth number in an answer, e.g. the year in a date). */
export function parseYear(value: string, numberIndex = 0): number | null {
  const match = [...value.matchAll(/-?\d+/g)][numberIndex];
  if (!match) return null;
  const year = Number(match[0]);
  const after = value.slice(match.index + match[0].length);
  if (BC_PATTERN.test(after)) return -Math.abs(year);
  if (AD_PATTERN.test(after)) return Math.abs(year);
  return year;
}

export function parseDecimal(value: string): number {
  const cleaned = value
    .replace(/[’'\s%]/g, "")
    .replace(",", ".")
    .replace(/[^\d.]/g, "");
  return cleaned ? Number.parseFloat(cleaned) : Number.NaN;
}
