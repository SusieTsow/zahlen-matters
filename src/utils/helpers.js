export const randomInt = (min, max) =>
  min + Math.floor(Math.random() * (max - min + 1));
export const pick = (items) => items[Math.floor(Math.random() * items.length)];
export const pad2 = (n) => String(n).padStart(2, "0");
export const swissFormat = (n) =>
  String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "'");
export const extractNumbers = (value) =>
  (value.match(/\d+/g) || []).map(Number);
export function parseTime(value) {
  const matches = value.match(/\d+/g);
  if (!matches) return null;
  if (matches.length >= 2) return [Number(matches[0]), Number(matches[1])];
  const digits = matches[0];
  return digits.length <= 2
    ? [Number(digits), 0]
    : [Number(digits.slice(0, -2)), Number(digits.slice(-2))];
}
export function parseDecimal(value) {
  const cleaned = value
    .replace(/[’'\s%]/g, "")
    .replace(",", ".")
    .replace(/[^\d.]/g, "");
  return cleaned ? Number.parseFloat(cleaned) : Number.NaN;
}
