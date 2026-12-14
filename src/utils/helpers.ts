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

export function parseDecimal(value: string): number {
  const cleaned = value
    .replace(/[’'\s%]/g, "")
    .replace(",", ".")
    .replace(/[^\d.]/g, "");
  return cleaned ? Number.parseFloat(cleaned) : Number.NaN;
}
