import {
  numberToGerman as num,
  yearToGerman,
  ordinalDate,
  type YearEra,
} from "./germanNumbers";
import {
  randomInt as rnd,
  pick,
  pad2,
  swissFormat,
  extractNumbers,
  parseTime,
  parseDecimal,
  parseYear,
} from "./helpers";
import {
  bigNumberTemplates,
  dateDativeTemplates,
  dateNominativeTemplates,
  moneyTemplates,
  percentageTemplates,
  phoneTemplates,
  time24Templates,
  timeCasualTemplates,
  yearTemplates,
  decadeDativeTemplates,
  decadeGenitiveTemplates,
} from "./sentenceTemplates";
import type { Category, GeneratedQuestion, Question } from "../types";

const MONTHS = [
  "Januar",
  "Februar",
  "März",
  "April",
  "Mai",
  "Juni",
  "Juli",
  "August",
  "September",
  "Oktober",
  "November",
  "Dezember",
];
const DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

function genTime24(): GeneratedQuestion {
  const h = rnd(0, 23),
    m = Math.random() < 0.2 ? 0 : rnd(0, 59);
  const words = `${h === 1 ? "ein" : num(h)} Uhr${m ? " " + num(m) : ""}`;
  const tip =
    h === 1
      ? "For 1 o’clock, say “ein Uhr,” not “eins Uhr.” Add the minutes directly after “Uhr.”"
      : m === 0
        ? "For an exact hour, say “… Uhr” with no minutes."
        : "For formal times (broadcasts, appointments, schedules), use the 24-hour system: hour, then “Uhr,” then minutes.";
  return {
    words,
    templates: time24Templates,
    solution: `${h}:${pad2(m)}`,
    check: (s) => {
      const t = parseTime(s);
      return !!t && t[0] === h && t[1] === m;
    },
    tip,
  };
}
function genTimeCasual(): GeneratedQuestion {
  const h = rnd(1, 12),
    m = pick([0, 15, 30, 45, 5, 10, 20, 25, 35, 40, 50, 55, 30, 15, 45, 30]);
  const next = (h % 12) + 1;
  const spokenHour = (n: number) => (n === 1 ? "eins" : num(n));
  let words, tip;
  if (m === 0) {
    words = `${h === 1 ? "ein" : num(h)} Uhr`;
    tip =
      "For an exact hour, say “drei Uhr”; in casual speech, “um drei” is also common.";
  } else if (m === 15) {
    words = `Viertel nach ${spokenHour(h)}`;
    tip =
      "“Viertel nach” means a quarter past (:15). Swiss German dialects may use “Viertel ab drei.”";
  } else if (m === 30) {
    words = `halb ${spokenHour(next)}`;
    tip = `“halb ${spokenHour(next)}” means half an hour until ${next} o’clock, or ${h}:30.`;
  } else if (m === 45) {
    words = `Viertel vor ${spokenHour(next)}`;
    tip = `“Viertel vor ${spokenHour(next)}” means ${h}:45.`;
  } else if (m === 25 || m === 35) {
    words = `fünf ${m === 25 ? "vor" : "nach"} halb ${spokenHour(next)}`;
    tip = `Use “halb” as the reference: “halb ${spokenHour(next)}” is ${h}:30, then ${m === 25 ? "subtract" : "add"} 5 minutes.`;
  } else if (m < 30) {
    words = `${num(m)} nach ${spokenHour(h)}`;
    tip = `“${words}” means ${m} minutes after ${h}:00.`;
  } else {
    words = `${num(60 - m)} vor ${spokenHour(next)}`;
    tip = `“${words}” means ${h}:${pad2(m)}.`;
  }
  const alternative = h === 12 ? 0 : h + 12;
  return {
    words,
    templates: timeCasualTemplates,
    solution: `${h}:${pad2(m)} or ${alternative}:${pad2(m)}`,
    check: (s) => {
      const t = parseTime(s);
      return !!t && t[1] === m && (t[0] === h || t[0] === alternative);
    },
    tip,
  };
}
function genDate(): GeneratedQuestion {
  const month = rnd(1, 12);
  const day = rnd(1, DAYS_IN_MONTH[month - 1]);
  const withYear = Math.random() < 0.55;
  const eraRoll = Math.random();
  const era: YearEra = !withYear
    ? "none"
    : eraRoll < 0.12
      ? "bc"
      : eraRoll < 0.24
        ? "ad"
        : "none";
  const year =
    era === "bc"
      ? -rnd(1, 500)
      : era === "ad"
        ? rnd(1, 2026)
        : Math.random() < 0.5
          ? rnd(1950, 1999)
          : rnd(2000, 2035);

  const nominative = Math.random() < 0.3;
  const numericMonth = Math.random() < 0.35;
  const ordinal = (n: number) => {
    const word = ordinalDate(n);
    return nominative ? word.slice(0, -1) : word;
  };
  const dayWord = ordinal(day);
  const monthWord = numericMonth ? cap(ordinal(month)) : MONTHS[month - 1];
  const words = `${nominative ? "der " : "am "}${dayWord} ${monthWord}${withYear ? ` ${yearToGerman(year, era)}` : ""}`;

  let tip: string;
  if (era === "bc")
    tip = `“vor Christus” (v. Chr.) marks years before year 1: “${yearToGerman(year, era)}” means ${-year} BC. Write ${day}.${month}.${-year} v. Chr. or ${day}.${month}.-${-year}.`;
  else if (era === "ad")
    tip = `“nach Christus” (n. Chr.) marks AD years; you can leave it out and write just ${year}.`;
  else if (numericMonth)
    tip = `The month can also be written as an ordinal: “${nominative ? "der" : "am"} ${dayWord} ${monthWord}” = ${day}.${month}.`;
  else if ([1, 3, 7, 8].includes(day))
    tip =
      "“Ersten, dritten, siebten, achten” are irregular ordinal forms and need special attention.";
  else if (withYear && year < 2000)
    tip = `${year} is read as “${yearToGerman(year)}”: use the hundreds form, not “tausend.”`;
  else if (nominative)
    tip =
      "“Der dritte Mai” uses the nominative (-te); “am dritten Mai” uses the dative (-ten).";
  else
    tip =
      "Dates use ordinal numbers: days 1–19 usually add “-ten,” while 20 and above add “-sten.”";

  return {
    words,
    templates: nominative ? dateNominativeTemplates : dateDativeTemplates,
    solution: `${day}.${month}.${withYear ? (year < 0 ? `${-year} v. Chr.` : year) : ""}`,
    check: (s) => {
      const n = extractNumbers(s);
      const spokenYear = parseYear(s, 2);
      const shortYear = year < 0 ? -(-year % 100) : year % 100;
      return (
        n[0] === day &&
        n[1] === month &&
        (!withYear || spokenYear === year || spokenYear === shortYear)
      );
    },
    tip,
  };
}

function genYear(): GeneratedQuestion {
  const r = Math.random();
  const year =
    r < 0.2
      ? -rnd(1, 500)
      : r < 0.5
        ? rnd(1900, 1999)
        : r < 0.8
          ? rnd(2000, 2035)
          : rnd(1100, 1899);
  const era: YearEra = year < 0 ? "bc" : Math.random() < 0.15 ? "ad" : "none";
  const words = yearToGerman(year, era);
  let tip: string;
  if (era === "bc")
    tip = `“${words}” means ${-year} BC: “vor Christus” (v. Chr.) marks years before year 1. Write ${-year} v. Chr. or -${-year}.`;
  else if (era === "ad")
    tip = `“nach Christus” (n. Chr.) is an optional way to mark AD years; write just ${year}.`;
  else if (year < 2000)
    tip =
      "For 1100–1999, use the hundreds form, for example “neunzehnhundert…”. Do not add “in” before the year.";
  else
    tip =
      "From 2000 onward, read the number normally, for example “zweitausend…”. Do not add “in” before the year.";
  return {
    words,
    templates: yearTemplates,
    solution: year < 0 ? `${-year} v. Chr.` : String(year),
    check: (s) => parseYear(s) === year,
    tip,
  };
}

function genDecade(): GeneratedQuestion {
  const starts = Array.from({ length: 21 }, (_, index) => 1810 + index * 10).filter(
    (start) => start !== 1900 && start !== 2000,
  );
  const decadeStart = pick(starts);
  const stem = yearToGerman(decadeStart);
  const dative = Math.random() < 0.5;
  return {
    words: dative ? `den ${stem}er Jahren` : `der ${stem}er Jahre`,
    templates: dative ? decadeDativeTemplates : decadeGenitiveTemplates,
    solution: `${decadeStart}er`,
    check: (answer) => {
      const normalized = answer.trim();
      const match = /^(\d{4})(er)?$/.exec(normalized);
      return !!match && match[1] === String(decadeStart);
    },
    tip: `The decade is written as the ${stem}er form: use “Jahren” for the dative plural (“den … Jahren”) and “Jahre” for the genitive (“der … Jahre”). A decade is a time span, unlike a single year.`,
  };
}

function genMoney(): GeneratedQuestion {
  const tier = pick(["small", "mid", "mid", "large", "huge"]),
    euro = Math.random() < 0.2,
    currency = euro ? ["Euro", "Cent"] : ["Franken", "Rappen"];
  const randomCents = () => (euro ? rnd(0, 99) : rnd(0, 19) * 5);
  let francs, cents;
  if (tier === "small") {
    francs = rnd(0, 9);
    cents = randomCents();
    if (!francs && !cents) cents = 50;
  } else if (tier === "mid") {
    francs = rnd(10, 99);
    cents = randomCents();
  } else if (tier === "large") {
    francs = rnd(100, 999);
    cents = Math.random() < 0.5 ? 0 : randomCents();
  } else {
    francs = rnd(100, 5000) * 10;
    cents = 0;
  }
  const francsWord = francs === 1 ? "ein" : num(francs);
  let words, tip;
  if (!francs) {
    words = `${num(cents)} ${currency[1]}`;
    tip = `For less than 1 ${euro ? "euro, only say Cent" : "franc, only say Rappen"}: “${words}” = 0.${pad2(cents)}.`;
  } else if (!cents) {
    words = `${francsWord} ${currency[0]}`;
    tip =
      francs >= 1000
        ? "For large amounts, listen for “tausend”: the part before it is thousands, and the remainder follows."
        : "For whole amounts, remember that German two-digit numbers usually say the ones first, then the tens.";
  } else if (Math.random() < 0.45) {
    words = `${francsWord} ${num(cents)}`;
    tip = `In casual speech, the currency unit is often omitted: “${words}” = ${francs}.${pad2(cents)}.`;
  } else {
    words = `${francsWord} ${currency[0]} ${num(cents)}`;
    tip = euro
      ? "For euros, the cents follow “Euro” in the same way."
      : "Remember the francs first, then the Rappen, as two separate parts.";
  }
  const total = francs * 100 + cents;
  return {
    words,
    templates: moneyTemplates,
    solution: `${euro ? "€" : "CHF"} ${swissFormat(francs)}.${pad2(cents)}`,
    check: (s) => {
      const value = parseDecimal(s);
      return !Number.isNaN(value) && Math.round(value * 100) === total;
    },
    tip,
  };
}
function genPhone(): GeneratedQuestion {
  const prefix = pick([
    "076",
    "077",
    "078",
    "079",
    "079",
    "044",
    "031",
    "061",
    "043",
  ]);
  const rest = Array.from({ length: 7 }, () => rnd(0, 9)).join("");
  const groups = [prefix, rest.slice(0, 3), rest.slice(3, 5), rest.slice(5)];
  const sayTwo = Math.random() < 0.35 && rest.includes("2"),
    grouped = Math.random() < 0.5;
  const digits = (s: string) =>
    [...s].map((d) => (d === "2" && sayTwo ? "zwo" : num(Number(d)))).join(" ");
  const group = (s: string) => (s[0] === "0" ? digits(s) : num(Number(s)));
  const words = grouped
    ? [digits(groups[0]), ...groups.slice(1).map(group)].join(", ")
    : groups.map(digits).join(", ");
  const target = groups.join("");
  return {
    words,
    templates: phoneTemplates,
    solution: groups.join(" "),
    check: (s) => {
      let value = s.replace(/\D/g, "");
      if (value.startsWith("0041")) value = "0" + value.slice(4);
      else if (value.startsWith("41") && value.length === 11)
        value = "0" + value.slice(2);
      return value === target;
    },
    tip: sayTwo
      ? "“Zwo” means zwei. It is sometimes used for phone numbers and radio broadcasts to avoid confusion with “drei.”"
      : "Swiss number format: 0XX XXX XX XX. Remember the area code, then group the remaining digits as 3-2-2.",
  };
}
function genBig(): GeneratedQuestion {
  if (Math.random() < 0.65) {
    const length = rnd(4, 9);
    let value = rnd(10 ** (length - 1), 10 ** length - 1);
    if (Math.random() < 0.35) value = Math.round(value / 1000) * 1000 || value;
    return {
      words: num(value),
      templates: bigNumberTemplates,
      solution: swissFormat(value),
      check: (s) => {
        const digits = s.replace(/\D/g, "");
        return digits !== "" && Number(digits) === value;
      },
      tip: "Listen for separators such as “Millionen” and “tausend,” as if you hear a comma. In each segment, write the ones before adding the tens.",
    };
  }
  const integer = rnd(0, 99),
    decimals = Array.from({ length: rnd(1, 2) }, () => rnd(0, 9))
      .join("")
      .replace(/^(\d)0$/, (_, d) => d + rnd(1, 9));
  const words = `${num(integer)} Komma ${[...decimals].map((d) => num(Number(d))).join(" ")} Prozent`,
    value = Number(`${integer}.${decimals}`);
  return {
    words,
    templates: percentageTemplates,
    solution: `${integer},${decimals} %`,
    check: (s) => {
      const parsed = parseDecimal(s);
      return !Number.isNaN(parsed) && Math.abs(parsed - value) < 1e-9;
    },
    tip: "Digits after the decimal point are read individually: “drei Komma eins vier” = 3.14. German uses a comma as the decimal separator.",
  };
}

export const CATEGORIES: Category[] = [
  {
    id: "time24",
    en: "Formal time",
    de: "Uhrzeit 24h",
    format: "14:30 or 1430",
    generate: genTime24,
  },
  {
    id: "timeCasual",
    en: "Casual time",
    de: "Uhrzeit Alltag",
    format: "2:30 (12-hour or 24-hour format accepted)",
    generate: genTimeCasual,
  },
  {
    id: "date",
    en: "Date",
    de: "Datum",
    format: "3.5.2026 / 3.5.44 v. Chr. (write 3.5. if no year is spoken)",
    generate: genDate,
  },
  {
    id: "year",
    en: "Year",
    de: "Jahreszahl",
    format: "1999 or 44 v. Chr. (-44 also accepted)",
    generate: genYear,
  },
  {
    id: "decade",
    en: "Decade",
    de: "Jahrzehnt",
    format: "1960 or 1960er",
    generate: genDecade,
  },
  {
    id: "money",
    en: "Amount",
    de: "Betrag",
    format: "12.50 or 12,50",
    generate: genMoney,
  },
  {
    id: "phone",
    en: "Telephone number",
    de: "Telefonnummer",
    format: "079 123 45 67",
    generate: genPhone,
  },
  {
    id: "big",
    en: "Large numbers & percentages",
    de: "Grosse Zahlen",
    format: "1234567 or 23.5",
    generate: genBig,
  },
];

export function createQuestion(categoryId: string): Question {
  const category =
    CATEGORIES.find((item) => item.id === categoryId) || CATEGORIES[0];
  const question = category.generate();
  const template = pick(question.templates);
  const index = template.indexOf("{x}");
  return {
    ...question,
    categoryId,
    before: template.slice(0, index),
    spokenValue: index === 0 ? cap(question.words) : question.words,
    after: template.slice(index + 3),
    id: `${Date.now()}-${Math.random()}`,
  };
}
