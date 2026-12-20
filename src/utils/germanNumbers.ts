const UNITS = [
  "null",
  "eins",
  "zwei",
  "drei",
  "vier",
  "fünf",
  "sechs",
  "sieben",
  "acht",
  "neun",
  "zehn",
  "elf",
  "zwölf",
  "dreizehn",
  "vierzehn",
  "fünfzehn",
  "sechzehn",
  "siebzehn",
  "achtzehn",
  "neunzehn",
];
const TENS = [
  "",
  "",
  "zwanzig",
  "dreissig",
  "vierzig",
  "fünfzig",
  "sechzig",
  "siebzig",
  "achtzig",
  "neunzig",
];

export function numberToGerman(n: number, final = true): string {
  if (n === 0) return "null";
  if (n < 20) return n === 1 ? (final ? "eins" : "ein") : UNITS[n];
  if (n < 100) {
    const tens = Math.floor(n / 10);
    const unit = n % 10;
    return `${unit ? (unit === 1 ? "ein" : UNITS[unit]) + "und" : ""}${TENS[tens]}`;
  }
  if (n < 1000) {
    const hundreds = Math.floor(n / 100);
    const rest = n % 100;
    return `${hundreds === 1 ? "ein" : UNITS[hundreds]}hundert${rest ? numberToGerman(rest, final) : ""}`;
  }
  const billions = Math.floor(n / 1e9);
  const millions = Math.floor(n / 1e6) % 1000;
  const remainder = n % 1e6;
  const parts = [];
  if (billions)
    parts.push(
      billions === 1
        ? "eine Milliarde"
        : `${numberToGerman(billions)} Milliarden`,
    );
  if (millions)
    parts.push(
      millions === 1 ? "eine Million" : `${numberToGerman(millions)} Millionen`,
    );
  if (remainder) {
    const thousands = Math.floor(remainder / 1000);
    const rest = remainder % 1000;
    parts.push(
      `${thousands ? numberToGerman(thousands, false) + "tausend" : ""}${rest ? numberToGerman(rest) : ""}`,
    );
  }
  return parts.join(" ");
}

export type YearEra = "none" | "bc" | "ad";

export function yearToGerman(year: number, era: YearEra = "none"): string {
  const value = Math.abs(year);
  const digits =
    value >= 1100 && value < 2000
      ? `${numberToGerman(Math.floor(value / 100))}hundert${value % 100 ? numberToGerman(value % 100) : ""}`
      : numberToGerman(value);
  if (era === "bc") return `${digits} vor Christus`;
  if (era === "ad") return `${digits} nach Christus`;
  return digits;
}

export function ordinalDate(n: number): string {
  const irregular: Record<number, string> = {
    1: "ersten",
    3: "dritten",
    7: "siebten",
    8: "achten",
  };
  if (n < 20) return irregular[n] || `${UNITS[n]}ten`;
  return `${numberToGerman(n)}sten`;
}
