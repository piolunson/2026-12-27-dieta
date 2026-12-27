const RAW = [
  ["Afganistan", "EUR", 47, 140],
  ["Albania", "EUR", 41, 120],
  ["Algieria", "EUR", 50, 200],
  ["Andora", "EUR", 50, 200],
  ["Angola", "USD", 61, 180],
  ["Arabia Saudyjska", "EUR", 50, 200],
  ["Argentyna", "USD", 50, 150],
  ["Armenia", "EUR", 42, 145],
  ["Australia", "AUD", 95, 270],
  ["Austria", "EUR", 57, 150],
  ["Azerbejdżan", "EUR", 43, 150],
  ["Bangladesz", "USD", 50, 120],
  ["Belgia", "EUR", 55, 200],
  ["Białoruś", "EUR", 42, 130],
  ["Bośnia i Hercegowina", "EUR", 41, 100],
  ["Brazylia", "EUR", 43, 120],
  ["Bułgaria", "EUR", 40, 120],
  ["Chile", "USD", 60, 120],
  ["Chiny", "EUR", 55, 170],
  ["Chorwacja", "EUR", 42, 125],
  ["Cypr", "EUR", 43, 160],
  ["Czechy", "EUR", 41, 120],
  ["Dania", "DKK", 446, 1430],
  ["Egipt", "USD", 55, 150],
  ["Ekwador", "USD", 44, 110],
  ["Estonia", "EUR", 45, 110],
  ["Etiopia", "USD", 55, 300],
  ["Finlandia", "EUR", 53, 180],
  ["Francja", "EUR", 55, 200],
  ["Gibraltar", "GBP", 45, 220, "Wielka Brytania"],
  ["Grecja", "EUR", 50, 160],
  ["Gruzja", "EUR", 48, 160],
  ["Hiszpania", "EUR", 50, 200],
  ["Hongkong", "USD", 55, 250],
  ["Indie", "EUR", 42, 210],
  ["Indonezja", "EUR", 41, 110],
  ["Irak", "USD", 60, 120],
  ["Iran", "EUR", 41, 95],
  ["Irlandia", "EUR", 52, 160],
  ["Islandia", "EUR", 56, 160],
  ["Izrael", "EUR", 70, 200],
  ["Japonia", "JPY", 7532, 22000],
  ["Jemen", "USD", 48, 160],
  ["Jordania", "EUR", 50, 130],
  ["Kambodża", "USD", 45, 100],
  ["Kanada", "CAD", 71, 190],
  ["Katar", "EUR", 41, 200],
  ["Kazachstan", "EUR", 45, 155],
  ["Kenia", "EUR", 41, 150],
  ["Kirgistan", "USD", 41, 150],
  ["Kolumbia", "USD", 49, 120],
  ["Demokratyczna Republika Konga", "USD", 66, 220, "Kongo"],
  ["Korea Południowa", "EUR", 46, 170],
  ["Koreańska Republika Ludowo-Demokratyczna", "EUR", 48, 170, "Korea Północna"],
  ["Kostaryka", "USD", 50, 140],
  ["Kuba", "EUR", 50, 140],
  ["Kuwejt", "EUR", 39, 200],
  ["Laos", "USD", 54, 100],
  ["Liban", "USD", 57, 150],
  ["Libia", "EUR", 52, 100],
  ["Liechtenstein", "CHF", 88, 220],
  ["Litwa", "EUR", 45, 150],
  ["Luksemburg", "EUR", 55, 200],
  ["Łotwa", "EUR", 57, 132],
  ["Macedonia Północna", "EUR", 43, 138, "Macedonia"],
  ["Malezja", "EUR", 41, 140],
  ["Malta", "EUR", 43, 180],
  ["Maroko", "EUR", 41, 130],
  ["Meksyk", "USD", 58, 154],
  ["Mołdowa", "EUR", 45, 94, "Mołdawia"],
  ["Monako", "EUR", 55, 200],
  ["Mongolia", "EUR", 45, 154],
  ["Niderlandy", "EUR", 50, 150, "Holandia"],
  ["Niemcy", "EUR", 49, 170],
  ["Nigeria", "EUR", 46, 240],
  ["Norwegia", "NOK", 496, 1650],
  ["Nowa Zelandia", "USD", 58, 180],
  ["Oman", "EUR", 40, 240],
  ["Pakistan", "EUR", 38, 200],
  ["Palestyńska Władza Narodowa", "EUR", 70, 200, "Palestyna"],
  ["Panama", "USD", 52, 140],
  ["Peru", "USD", 50, 150],
  ["Portugalia", "EUR", 49, 150],
  ["Republika Południowej Afryki", "USD", 52, 275, "RPA Afryka"],
  ["Rosja", "EUR", 48, 200],
  ["Rumunia", "EUR", 42, 110],
  ["San Marino", "EUR", 53, 192],
  ["Senegal", "EUR", 44, 120],
  ["Serbia i Czarnogóra", "EUR", 40, 110, "Serbia Czarnogóra"],
  ["Singapur", "USD", 56, 230],
  ["Słowacja", "EUR", 47, 132],
  ["Słowenia", "EUR", 45, 143],
  ["Stany Zjednoczone (USA)", "USD", 59, 200, "USA Ameryka", true],
  ["Syria", "USD", 50, 150],
  ["Szwajcaria", "CHF", 88, 220],
  ["Szwecja", "SEK", 510, 2000],
  ["Tadżykistan", "EUR", 41, 140],
  ["Tajlandia", "USD", 42, 110],
  ["Tajwan", "EUR", 40, 142],
  ["Tanzania", "USD", 53, 150],
  ["Tunezja", "EUR", 37, 100],
  ["Turcja", "USD", 53, 185],
  ["Turkmenistan", "EUR", 47, 90],
  ["Ukraina", "EUR", 41, 180],
  ["Urugwaj", "USD", 50, 80],
  ["Uzbekistan", "EUR", 41, 140],
  ["Watykan", "EUR", 53, 192],
  ["Wenezuela", "USD", 60, 220],
  ["Węgry", "EUR", 44, 143],
  ["Wielka Brytania", "GBP", 45, 220, "Anglia UK Brytania"],
  ["Wietnam", "USD", 53, 160],
  ["Włochy", "EUR", 53, 192],
  ["Wybrzeże Kości Słoniowej", "EUR", 33, 100],
  ["Zimbabwe", "EUR", 39, 90],
  ["Zjednoczone Emiraty Arabskie", "EUR", 43, 220, "ZEA Emiraty"],
];

export const USA_CITIES = [
  { id: "other", name: "Pozostałe miasta", hotelCents: 20000 },
  { id: "nyc", name: "Nowy Jork", hotelCents: 35000 },
  { id: "dc", name: "Waszyngton", hotelCents: 30000 },
];

export const VEHICLES = [
  { id: "car-small", name: "Samochód do 900 cm³ — 0,89 zł", rate: 89 },
  { id: "car-big", name: "Samochód powyżej 900 cm³ — 1,15 zł", rate: 115 },
  { id: "moto", name: "Motocykl — 0,69 zł", rate: 69 },
  { id: "moped", name: "Motorower — 0,42 zł", rate: 42 },
];

export const OTHER = {
  id: "inne",
  name: "Inne państwo (spoza listy)",
  currency: "EUR",
  dietCents: 4100,
  hotelCents: 14000,
  alias: "pozostałe",
  usa: false,
};

function slug(name) {
  return name
    .toLowerCase()
    .replaceAll("ł", "l")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function toCountry(row) {
  const [name, currency, diet, hotel, alias = "", usa = false] = row;
  return {
    id: slug(name),
    name,
    currency,
    dietCents: Math.round(diet * 100),
    hotelCents: Math.round(hotel * 100),
    alias,
    usa: usa === true,
  };
}

export const COUNTRIES = RAW.map(toCountry);

export function countryById(id) {
  if (id === OTHER.id) return OTHER;
  return COUNTRIES.find((country) => country.id === id) || null;
}

export function percent(cents, num, den) {
  return Math.floor((cents * num + Math.floor(den / 2)) / den);
}

export function plural(n, one, few, many) {
  const abs = Math.abs(n);
  const n10 = abs % 10;
  const n100 = abs % 100;
  if (abs === 1) return one;
  if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return few;
  return many;
}

export function formatDuration(minutes) {
  const days = Math.floor(minutes / 1440);
  const hours = Math.floor((minutes % 1440) / 60);
  const mins = minutes % 60;
  const parts = [];
  if (days) parts.push(`${days} ${plural(days, "doba", "doby", "dób")}`);
  if (hours) parts.push(`${hours} ${plural(hours, "godzina", "godziny", "godzin")}`);
  if (mins || !parts.length) parts.push(`${mins} ${plural(mins, "minuta", "minuty", "minut")}`);
  return parts.join(" ");
}

export function formatMoney(cents, currency) {
  const formatted = new Intl.NumberFormat("pl-PL", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(cents / 100);
  return `${formatted} ${currency}`;
}

export function parseAmountToCents(value) {
  if (value == null) return { ok: false, empty: true };
  const text = String(value).trim().replace(/\s/g, "").replace(",", ".");
  if (!text) return { ok: false, empty: true };
  if (!/^\d+(\.\d{1,2})?$/.test(text)) return { ok: false };
  const [whole, frac = ""] = text.split(".");
  const cents = Number(whole) * 100 + Number((frac + "00").slice(0, 2));
  if (!Number.isSafeInteger(cents) || cents > 100000000) return { ok: false };
  return { ok: true, cents };
}

export function parseKmToCenti(value) {
  const parsed = parseAmountToCents(value);
  if (!parsed.ok) return parsed;
  if (parsed.cents <= 0 || parsed.cents > 10000000) return { ok: false };
  return { ok: true, centi: parsed.cents };
}

export function mileageCents(centiKm, rateGrosz) {
  return percent(centiKm * rateGrosz, 1, 100);
}

export function toPlnCents(foreignCents, rate) {
  if (!Number.isFinite(rate)) return null;
  return Math.round(foreignCents * rate);
}

export function dietPeriods(minutes, mode) {
  if (minutes <= 0) return [];
  const full = Math.floor(minutes / 1440);
  const rem = minutes % 1440;
  if (mode === "kraj" && full === 0) {
    let num = 1;
    let den = 1;
    if (minutes < 480) {
      num = 0;
      den = 1;
    } else if (minutes <= 720) {
      den = 2;
    }
    return [{ minutes, num, den, kind: "single" }];
  }
  const periods = [];
  for (let i = 0; i < full; i += 1) {
    periods.push({ minutes: 1440, num: 1, den: 1, kind: "full" });
  }
  if (rem > 0) {
    if (mode === "kraj") {
      periods.push({ minutes: rem, num: 1, den: rem <= 480 ? 2 : 1, kind: "partial" });
    } else if (rem <= 480) {
      periods.push({ minutes: rem, num: 1, den: 3, kind: "partial" });
    } else if (rem <= 720) {
      periods.push({ minutes: rem, num: 1, den: 2, kind: "partial" });
    } else {
      periods.push({ minutes: rem, num: 1, den: 1, kind: "partial" });
    }
  }
  return periods;
}

export function startedDays(minutes) {
  if (minutes <= 0) return 0;
  return Math.ceil(minutes / 1440);
}

function dateKey(date) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

const MONTHS = ["sty", "lut", "mar", "kwi", "maj", "cze", "lip", "sie", "wrz", "paź", "lis", "gru"];

function shortDate(date) {
  return `${date.getDate()} ${MONTHS[date.getMonth()]}`;
}

export function detectNights(start, end) {
  if (!(start instanceof Date) || !(end instanceof Date) || end.getTime() <= start.getTime()) return [];
  const nights = [];
  const cursor = new Date(start.getFullYear(), start.getMonth(), start.getDate() - 1);
  const last = new Date(end.getFullYear(), end.getMonth(), end.getDate());
  while (cursor <= last) {
    const windowStart = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate(), 21, 0, 0, 0);
    const windowEnd = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() + 1, 7, 0, 0, 0);
    const from = Math.max(windowStart.getTime(), start.getTime());
    const to = Math.min(windowEnd.getTime(), end.getTime());
    const overlapMin = Math.round((to - from) / 60000);
    if (overlapMin >= 360) {
      const next = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() + 1);
      nights.push({
        key: dateKey(cursor),
        label: `${shortDate(cursor)} / ${shortDate(next)}`,
        overlapMin,
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return nights;
}

function mealOf(mealsByIndex, index) {
  const meal = mealsByIndex?.[index] || mealsByIndex?.[String(index)] || {};
  return { s: !!meal.s, o: !!meal.o, k: !!meal.k };
}

function applyDomestic(base, full, meal) {
  let deduction = 0;
  if (meal.s) deduction += percent(full, 1, 4);
  if (meal.o) deduction += percent(full, 1, 2);
  if (meal.k) deduction += percent(full, 1, 4);
  return Math.max(0, base - deduction);
}

function applyForeign(base, meal) {
  if (meal.s && meal.o && meal.k) return percent(base, 1, 4);
  let deduction = 0;
  if (meal.s) deduction += percent(base, 15, 100);
  if (meal.o) deduction += percent(base, 30, 100);
  if (meal.k) deduction += percent(base, 30, 100);
  return Math.max(0, base - deduction);
}

export function computeAllowance(spec) {
  const {
    mode,
    start,
    end,
    dietCents,
    hotelLimitCents,
    currency,
    mealsByIndex = {},
    nightOverrides = {},
    defaultNightMode = "none",
    local = false,
    car = false,
    station = "none",
    mileage = null,
  } = spec;
  if (!(start instanceof Date) || !(end instanceof Date) || Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return { ok: false, error: "Uzupełnij datę wyjazdu i powrotu." };
  }
  if (end.getTime() <= start.getTime()) {
    return { ok: false, error: "Powrót musi być później niż wyjazd." };
  }
  const minutes = Math.round((end.getTime() - start.getTime()) / 60000);
  if (minutes > 1440 * 120) {
    return { ok: false, error: "Podróż jest dłuższa niż 120 dób. Podziel ją na części." };
  }
  const warnings = [];
  const periods = dietPeriods(minutes, mode).map((period, index) => {
    const meal = mealOf(mealsByIndex, index);
    const baseCents = period.num === 0 ? 0 : percent(dietCents * period.num, 1, period.den);
    const dueCents = mode === "kraj" ? applyDomestic(baseCents, dietCents, meal) : applyForeign(baseCents, meal);
    return { ...period, index, meal, baseCents, dueCents };
  });
  const dietSum = periods.reduce((sum, period) => sum + period.dueCents, 0);
  const nights = detectNights(start, end).map((night) => {
    const choice = nightOverrides[night.key] || {};
    const nightMode = ["lump", "receipt", "none"].includes(choice.mode) ? choice.mode : defaultNightMode;
    let dueCents = 0;
    let capped = false;
    if (nightMode === "lump") {
      dueCents = mode === "kraj" ? percent(dietCents, 3, 2) : percent(hotelLimitCents, 1, 4);
    } else if (nightMode === "receipt") {
      const parsed = parseAmountToCents(choice.amount);
      if (!parsed.ok) {
        warnings.push(`Noc ${night.label}: wpisz kwotę rachunku.`);
      } else if (!choice.over && parsed.cents > hotelLimitCents) {
        dueCents = hotelLimitCents;
        capped = true;
        warnings.push(`Noc ${night.label}: rachunek ścięty do limitu ${formatMoney(hotelLimitCents, currency)}.`);
      } else {
        dueCents = parsed.cents;
      }
    }
    return { ...night, mode: nightMode, dueCents, capped };
  });
  const hotelSum = nights.reduce((sum, night) => sum + night.dueCents, 0);
  const started = startedDays(minutes);
  let localCents = 0;
  if (local && !(mode === "zagranica" && car)) {
    localCents = started * (mode === "kraj" ? percent(dietCents, 1, 5) : percent(dietCents, 1, 10));
  }
  let stationCents = 0;
  if (mode === "zagranica" && !car) {
    if (station === "one") stationCents = percent(dietCents, 1, 2);
    if (station === "both") stationCents = dietCents;
  }
  let mileagePlnCents = 0;
  if (mileage && mileage.centiKm > 0 && mileage.rateGrosz > 0) {
    mileagePlnCents = mileageCents(mileage.centiKm, mileage.rateGrosz);
  }
  const lines = [{ id: "diet", label: "Dieta", cents: dietSum, currency }];
  if (hotelSum) lines.push({ id: "hotel", label: "Noclegi", cents: hotelSum, currency });
  if (localCents) {
    lines.push({
      id: "local",
      label: "Komunikacja miejscowa",
      cents: localCents,
      currency,
    });
  }
  if (stationCents) lines.push({ id: "station", label: "Dojazd na dworzec lub lotnisko", cents: stationCents, currency });
  if (mileagePlnCents) lines.push({ id: "km", label: "Kilometrówka", cents: mileagePlnCents, currency: "PLN" });
  return {
    ok: true,
    error: "",
    warnings,
    mode,
    minutes,
    currency,
    dietCents,
    hotelLimitCents,
    periods,
    nights,
    lines,
    allowanceCents: dietSum + hotelSum + localCents + stationCents,
    mileagePlnCents,
  };
}

export async function fetchRate(base) {
  const url = `https://api.frankfurter.dev/v2/rates?base=${encodeURIComponent(base)}&quotes=PLN`;
  const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(String(response.status));
  const data = await response.json();
  const row = Array.isArray(data) ? data.find((item) => item.base === base && item.quote === "PLN") : null;
  if (!row || typeof row.rate !== "number") throw new Error("shape");
  return { rate: row.rate, date: row.date };
}

export function fromLocalInput(value) {
  if (!value || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) return null;
  const [datePart, timePart] = value.split("T");
  const [year, month, day] = datePart.split("-").map(Number);
  const [hour, minute] = timePart.split(":").map(Number);
  const date = new Date(year, month - 1, day, hour, minute, 0, 0);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
  return date;
}

const DRAFT_KEY = "dieta-draft-v1";
const SAVES_KEY = "dieta-saves-v1";
const FX_KEY = "dieta-fx-v1";

function pad(n) {
  return String(n).padStart(2, "0");
}

function toLocalInput(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function defaultState() {
  const end = new Date();
  end.setSeconds(0, 0);
  end.setMinutes(0);
  end.setHours(16);
  const start = new Date(end.getTime());
  start.setDate(start.getDate() - 1);
  start.setHours(7);
  start.setMinutes(0);
  return {
    mode: "kraj",
    start: toLocalInput(start),
    end: toLocalInput(end),
    countryId: "niemcy",
    city: "other",
    filter: "",
    meals: {},
    nights: {},
    local: false,
    car: false,
    station: "none",
    kmOn: false,
    km: "",
    vehicle: "car-big",
  };
}

function normalize(source) {
  const base = defaultState();
  const data = source && typeof source === "object" ? source : {};
  return {
    ...base,
    mode: data.mode === "zagranica" ? "zagranica" : "kraj",
    start: typeof data.start === "string" ? data.start : base.start,
    end: typeof data.end === "string" ? data.end : base.end,
    countryId: typeof data.countryId === "string" ? data.countryId : base.countryId,
    city: ["other", "nyc", "dc"].includes(data.city) ? data.city : "other",
    filter: typeof data.filter === "string" ? data.filter : "",
    meals: data.meals && typeof data.meals === "object" ? data.meals : {},
    nights: data.nights && typeof data.nights === "object" ? data.nights : {},
    local: !!data.local,
    car: !!data.car,
    station: ["none", "one", "both"].includes(data.station) ? data.station : "none",
    kmOn: !!data.kmOn,
    km: typeof data.km === "string" ? data.km : "",
    vehicle: VEHICLES.some((vehicle) => vehicle.id === data.vehicle) ? data.vehicle : base.vehicle,
  };
}

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function fold(value) {
  return value
    .toLowerCase()
    .replaceAll("ł", "l")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

function formatIsoDate(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long", year: "numeric" }).format(new Date(year, month - 1, day));
}

function periodLegend(period) {
  const fraction = period.num === 0 ? "bez diety" : period.den === 1 ? "pełna dieta" : period.den === 2 ? "połowa diety" : "1/3 diety";
  const time = period.kind === "full" ? "pełne 24 godziny" : formatDuration(period.minutes);
  const name = period.kind === "partial" ? "Niedokończona doba" : period.kind === "single" ? "Jedna doba" : `Doba ${period.index + 1}`;
  return `${name} · ${time} · ${fraction}`;
}

function boot() {
  const form = document.querySelector("#form");
  if (!form) return;
  const startEl = document.querySelector("#start");
  const endEl = document.querySelector("#end");
  const filterEl = document.querySelector("#filter");
  const countryEl = document.querySelector("#country");
  const cityEl = document.querySelector("#city");
  const cityWrap = document.querySelector("#city-wrap");
  const foreignFields = document.querySelector("#foreign-fields");
  const localKraj = document.querySelector("#local-kraj");
  const localZagr = document.querySelector("#local-zagr");
  const localEl = document.querySelector("#local");
  const localZ = document.querySelector("#local-z");
  const carEl = document.querySelector("#car");
  const stationEl = document.querySelector("#station");
  const kmOn = document.querySelector("#km-on");
  const kmEl = document.querySelector("#km");
  const kmFields = document.querySelector("#km-fields");
  const vehicleEl = document.querySelector("#vehicle");
  const periodsEl = document.querySelector("#periods");
  const nightsEl = document.querySelector("#nights");
  const durationEl = document.querySelector("#duration");
  const countryRate = document.querySelector("#country-rate");
  const totalEl = document.querySelector("#total");
  const extraEl = document.querySelector("#extra");
  const fxEl = document.querySelector("#fx");
  const breakdownEl = document.querySelector("#breakdown");
  const warningsEl = document.querySelector("#warnings");
  const copyNote = document.querySelector("#copy-note");
  const fxRefresh = document.querySelector("#fx-refresh");
  const savesEl = document.querySelector("#saves");
  let state = normalize(loadJson(DRAFT_KEY, null));
  let periodSig = "";
  let nightSig = "";
  let saveSig = "";
  let fxKey = "";
  let fxToken = 0;

  for (const vehicle of VEHICLES) {
    const option = document.createElement("option");
    option.value = vehicle.id;
    option.textContent = vehicle.name;
    vehicleEl.append(option);
  }

  function persist() {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(state));
    } catch {
      /* przeglądarka może blokować zapis */
    }
  }

  function readFx() {
    const data = loadJson(FX_KEY, {});
    return data && typeof data === "object" ? data : {};
  }

  function writeFx(currency, entry) {
    const all = readFx();
    all[currency] = entry;
    try {
      localStorage.setItem(FX_KEY, JSON.stringify(all));
    } catch {
      /* cache kursu jest opcjonalny */
    }
  }

  function loadSaves() {
    const data = loadJson(SAVES_KEY, []);
    return Array.isArray(data) ? data : [];
  }

  function writeSaves(items) {
    try {
      localStorage.setItem(SAVES_KEY, JSON.stringify(items.slice(0, 20)));
    } catch {
      /* lista zapisów jest opcjonalna */
    }
  }

  function fillCountries() {
    const query = fold(state.filter || "");
    const items = [...COUNTRIES, OTHER]
      .filter((country) => !query || fold(`${country.name} ${country.alias}`).includes(query) || country.id === state.countryId)
      .sort((a, b) => {
        if (a.id === OTHER.id) return 1;
        if (b.id === OTHER.id) return -1;
        return a.name.localeCompare(b.name, "pl");
      });
    countryEl.replaceChildren();
    if (!items.length) {
      const option = document.createElement("option");
      option.value = "";
      option.textContent = "Brak państwa";
      countryEl.append(option);
      return;
    }
    for (const country of items) {
      const option = document.createElement("option");
      option.value = country.id;
      option.textContent = country.name;
      countryEl.append(option);
    }
    if (items.some((country) => country.id === state.countryId)) countryEl.value = state.countryId;
  }

  function pushForm() {
    const radio = form.querySelector(`input[name="mode"][value="${state.mode}"]`);
    if (radio) radio.checked = true;
    startEl.value = state.start;
    endEl.value = state.end;
    filterEl.value = state.filter;
    fillCountries();
    cityEl.value = state.city;
    localEl.checked = state.local;
    localZ.checked = state.local;
    carEl.checked = state.car;
    stationEl.value = state.station;
    kmOn.checked = state.kmOn;
    kmEl.value = state.km;
    vehicleEl.value = state.vehicle;
  }

  function currentCountry() {
    return countryById(state.countryId);
  }

  function hotelLimitFor(country) {
    if (!country?.usa) return country.hotelCents;
    const city = USA_CITIES.find((item) => item.id === state.city) || USA_CITIES[0];
    return city.hotelCents;
  }

  function evaluate() {
    const foreign = state.mode === "zagranica";
    const country = foreign ? currentCountry() : null;
    if (foreign && !country) return { ok: false, error: "Wybierz państwo docelowe." };
    const dietCents = foreign ? country.dietCents : 4500;
    const currency = foreign ? country.currency : "PLN";
    const hotelLimitCents = foreign ? hotelLimitFor(country) : 90000;
    let mileage = null;
    const warnings = [];
    if (state.kmOn) {
      const parsed = parseKmToCenti(state.km);
      const vehicle = VEHICLES.find((item) => item.id === state.vehicle) || VEHICLES[1];
      if (!parsed.ok) warnings.push(parsed.empty ? "Podaj kilometry." : "Kilometry wpisz jako liczbę, maksymalnie dwa miejsca po przecinku.");
      else mileage = { centiKm: parsed.centi, rateGrosz: vehicle.rate };
    }
    const result = computeAllowance({
      mode: state.mode,
      start: fromLocalInput(state.start),
      end: fromLocalInput(state.end),
      dietCents,
      hotelLimitCents,
      currency,
      mealsByIndex: state.meals,
      nightOverrides: state.nights,
      local: state.local,
      car: state.car,
      station: state.station,
      mileage,
    });
    if (state.mode === "zagranica" && state.car && (state.local || state.station !== "none")) {
      warnings.push("Podróż pojazdem: ryczałty dojazdu nie wchodzą do sumy.");
    }
    if (!result.ok) return result;
    result.warnings = [...warnings, ...result.warnings];
    if (foreign && country.usa) {
      const city = USA_CITIES.find((item) => item.id === state.city) || USA_CITIES[0];
      result.place = `${country.name}, ${city.name}`;
    } else {
      result.place = foreign ? country.name : "Polska";
    }
    return result;
  }

  function syncChrome(result) {
    foreignFields.hidden = state.mode !== "zagranica";
    localKraj.hidden = state.mode !== "kraj";
    localZagr.hidden = state.mode !== "zagranica";
    const country = currentCountry();
    cityWrap.hidden = !(state.mode === "zagranica" && country?.usa);
    kmFields.hidden = !state.kmOn;
    const locked = state.car && state.mode === "zagranica";
    stationEl.disabled = locked;
    localZ.disabled = locked;
    if (state.mode !== "zagranica") {
      countryRate.textContent = "Dieta krajowa: 45,00 zł za dobę. Limit noclegu z rachunku: 900,00 zł.";
      return;
    }
    if (!result.ok || !country) {
      countryRate.textContent = "Wybierz państwo z listy.";
      return;
    }
    countryRate.textContent = `Dieta ${formatMoney(country.dietCents, country.currency)} za dobę. Limit noclegu: ${formatMoney(result.hotelLimitCents, country.currency)}.`;
  }

  function buildPeriods(result) {
    periodsEl.replaceChildren();
    if (!result.ok) {
      const note = document.createElement("p");
      note.className = "danger";
      note.textContent = result.error;
      periodsEl.append(note);
      return;
    }
    for (const period of result.periods) {
      const field = document.createElement("fieldset");
      field.className = "period";
      const legend = document.createElement("legend");
      legend.textContent = `${periodLegend(period)} · baza ${formatMoney(period.baseCents, result.currency)}`;
      const meals = document.createElement("div");
      meals.className = "meals";
      for (const [key, label] of [["s", "Śniadanie"], ["o", "Obiad"], ["k", "Kolacja"]]) {
        const wrap = document.createElement("label");
        wrap.className = "check";
        const input = document.createElement("input");
        input.type = "checkbox";
        input.dataset.idx = String(period.index);
        input.dataset.meal = key;
        input.checked = period.meal[key];
        const span = document.createElement("span");
        span.textContent = label;
        wrap.append(input, span);
        meals.append(wrap);
      }
      const due = document.createElement("p");
      due.className = "due";
      due.dataset.due = String(period.index);
      due.textContent = `Należne ${formatMoney(period.dueCents, result.currency)}`;
      field.append(legend, meals, due);
      periodsEl.append(field);
    }
  }

  function syncPeriods(result) {
    const sig = result.ok
      ? result.periods.map((period) => `${period.minutes}:${period.num}/${period.den}:${period.baseCents}`).join("|") + result.currency
      : `err:${result.error}`;
    if (sig !== periodSig) {
      periodSig = sig;
      buildPeriods(result);
      return;
    }
    if (!result.ok) return;
    for (const period of result.periods) {
      const due = periodsEl.querySelector(`[data-due="${period.index}"]`);
      if (due) due.textContent = `Należne ${formatMoney(period.dueCents, result.currency)}`;
    }
  }

  function buildNights(result) {
    nightsEl.replaceChildren();
    if (!result.ok) return;
    if (!result.nights.length) {
      const note = document.createElement("p");
      note.className = "hint";
      note.textContent = "W tym zakresie nie ma noclegu trwającego co najmniej 6 godzin między 21:00 a 7:00.";
      nightsEl.append(note);
      return;
    }
    const lumpCents = result.mode === "kraj" ? percent(result.dietCents, 3, 2) : percent(result.hotelLimitCents, 1, 4);
    for (const night of result.nights) {
      const choice = state.nights[night.key] || { mode: night.mode, amount: "", over: false };
      const article = document.createElement("article");
      article.className = "night";
      article.dataset.key = night.key;
      article.dataset.mode = choice.mode || night.mode;
      const title = document.createElement("p");
      title.className = "night-title";
      title.textContent = `Noc ${night.label} · odpoczynek ${formatDuration(night.overlapMin)}`;
      const modeLabel = document.createElement("label");
      modeLabel.className = "field";
      const modeSpan = document.createElement("span");
      modeSpan.textContent = "Rozliczenie";
      const select = document.createElement("select");
      select.dataset.field = "mode";
      for (const [value, text] of [
        ["none", "Nie rozliczam"],
        ["lump", `Ryczałt ${formatMoney(lumpCents, result.currency)}`],
        ["receipt", "Rachunek"],
      ]) {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = text;
        select.append(option);
      }
      select.value = article.dataset.mode;
      modeLabel.append(modeSpan, select);
      const amountLabel = document.createElement("label");
      amountLabel.className = "field receipt-only";
      const amountSpan = document.createElement("span");
      amountSpan.textContent = `Kwota rachunku (${result.currency})`;
      const amount = document.createElement("input");
      amount.inputMode = "decimal";
      amount.autocomplete = "off";
      amount.placeholder = "np. 420";
      amount.dataset.field = "amount";
      amount.value = choice.amount || "";
      amountLabel.append(amountSpan, amount);
      const over = document.createElement("label");
      over.className = "check receipt-only";
      const overInput = document.createElement("input");
      overInput.type = "checkbox";
      overInput.dataset.field = "over";
      overInput.checked = !!choice.over;
      const overSpan = document.createElement("span");
      overSpan.textContent = "Ponad limit za zgodą pracodawcy";
      over.append(overInput, overSpan);
      article.append(title, modeLabel, amountLabel, over);
      nightsEl.append(article);
    }
  }

  function syncNights(result) {
    const sig = result.ok
      ? `${result.nights.map((night) => night.key).join(",")}|${result.hotelLimitCents}|${result.currency}|${result.mode}`
      : `err:${result.error}`;
    if (sig !== nightSig) {
      nightSig = sig;
      buildNights(result);
    }
  }

  function paintSummary(result) {
    warningsEl.replaceChildren();
    breakdownEl.replaceChildren();
    extraEl.textContent = "";
    if (!result.ok) {
      totalEl.textContent = "—";
      durationEl.textContent = "";
      const item = document.createElement("li");
      item.textContent = result.error;
      warningsEl.append(item);
      return;
    }
    durationEl.textContent = `Czas podróży: ${formatDuration(result.minutes)}.`;
    if (result.currency === "PLN") {
      totalEl.textContent = formatMoney(result.allowanceCents + result.mileagePlnCents, "PLN");
    } else {
      totalEl.textContent = formatMoney(result.allowanceCents, result.currency);
      if (result.mileagePlnCents) extraEl.textContent = `+ ${formatMoney(result.mileagePlnCents, "PLN")} kilometrówki`;
    }
    for (const line of result.lines) {
      const row = document.createElement("div");
      row.className = "row";
      const label = document.createElement("dt");
      label.textContent = line.label;
      const value = document.createElement("dd");
      value.textContent = formatMoney(line.cents, line.currency);
      row.append(label, value);
      breakdownEl.append(row);
    }
    for (const warning of result.warnings) {
      const item = document.createElement("li");
      item.textContent = warning;
      warningsEl.append(item);
    }
  }

  function paintFx(result) {
    fxRefresh.hidden = !result.ok || result.currency === "PLN";
    if (!result.ok) {
      fxEl.textContent = "";
      return;
    }
    if (result.currency === "PLN") {
      fxEl.textContent = "Całość jest w złotych.";
      return;
    }
    const quote = state.fx;
    if (!quote || quote.currency !== result.currency || (quote.pending && !quote.rate)) {
      fxEl.textContent = "Pobieram kurs ECB…";
      return;
    }
    if (quote.error) {
      fxEl.textContent = "Nie udało się pobrać kursu. Suma w walucie diety jest gotowa, złotówki wrócą po odświeżeniu.";
      return;
    }
    const pln = toPlnCents(result.allowanceCents, quote.rate) + result.mileagePlnCents;
    const when = quote.date ? formatIsoDate(quote.date) : "nieznaną datę";
    const rateText = new Intl.NumberFormat("pl-PL", { minimumFractionDigits: 4, maximumFractionDigits: 4 }).format(quote.rate);
    const prefix = quote.source === "cache-offline" ? "Brak sieci. Ostatni kurs" : quote.source === "cache" ? "Zapisany kurs" : "Kurs ECB";
    const refreshing = quote.pending ? " Odświeżam…" : "";
    fxEl.textContent = `${prefix} z ${when}: 1 ${result.currency} = ${rateText} zł. Orientacyjnie ${formatMoney(pln, "PLN")}.${refreshing}`;
  }

  function repaint() {
    const result = evaluate();
    syncChrome(result);
    syncPeriods(result);
    syncNights(result);
    paintSummary(result);
    paintFx(result);
    return result;
  }

  async function refreshFx(currency, force) {
    const token = ++fxToken;
    const cached = readFx()[currency];
    if (cached && !force) state.fx = { ...cached, currency, source: "cache" };
    else if (cached && force) state.fx = { ...cached, currency, source: "cache", pending: true };
    else state.fx = { pending: true, currency };
    repaint();
    try {
      const live = await fetchRate(currency);
      if (token !== fxToken) return;
      const entry = { currency, rate: live.rate, date: live.date };
      writeFx(currency, entry);
      state.fx = { ...entry, source: "live" };
    } catch {
      if (token !== fxToken) return;
      const again = readFx()[currency];
      state.fx = again ? { ...again, currency, source: "cache-offline" } : { error: true, currency };
    }
    repaint();
  }

  function maybeFx(result) {
    if (!result.ok || result.currency === "PLN") {
      fxKey = result.ok ? "PLN" : "";
      return;
    }
    if (fxKey === result.currency) return;
    fxKey = result.currency;
    refreshFx(result.currency, false);
  }

  function render() {
    const result = repaint();
    paintSaves();
    maybeFx(result);
  }

  function settlementText(result) {
    if (!result.ok) return result.error;
    const lines = [
      `Dieta — ${result.place}`,
      `${state.start.replace("T", " ")} – ${state.end.replace("T", " ")}`,
      `Czas: ${formatDuration(result.minutes)}`,
    ];
    for (const line of result.lines) lines.push(`${line.label}: ${formatMoney(line.cents, line.currency)}`);
    if (result.currency === "PLN") {
      lines.push(`Razem: ${formatMoney(result.allowanceCents + result.mileagePlnCents, "PLN")}`);
    } else {
      lines.push(`Razem: ${formatMoney(result.allowanceCents, result.currency)}`);
      if (state.fx?.rate && state.fx.currency === result.currency && !state.fx.error) {
        const pln = toPlnCents(result.allowanceCents, state.fx.rate) + result.mileagePlnCents;
        lines.push(`Orientacyjnie: ${formatMoney(pln, "PLN")} (kurs ${state.fx.date || "z pamięci"})`);
      }
    }
    lines.push("Stawki sfery budżetowej, t.j. Dz.U. 2023 poz. 2190. To nie jest porada prawna.");
    return lines.join("\n");
  }

  function autoLabel() {
    const start = fromLocalInput(state.start);
    const end = fromLocalInput(state.end);
    const fmt = new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "short" });
    const when = start && end ? `${fmt.format(start)} – ${fmt.format(end)}` : "Rozliczenie";
    const country = currentCountry();
    const where = state.mode === "kraj" ? "kraj" : country?.name || "zagranica";
    return `${when} · ${where}`;
  }

  function paintSaves() {
    const saves = loadSaves();
    const sig = saves.map((item) => item.id).join(",");
    if (sig === saveSig) return;
    saveSig = sig;
    savesEl.replaceChildren();
    if (!saves.length) {
      const item = document.createElement("li");
      item.className = "empty";
      item.textContent = "Nie ma zapisanych rozliczeń.";
      savesEl.append(item);
      return;
    }
    for (const item of saves) {
      const row = document.createElement("li");
      row.className = "save";
      const text = document.createElement("div");
      const name = document.createElement("p");
      name.textContent = item.label || "Rozliczenie";
      const when = document.createElement("p");
      when.className = "when";
      when.textContent = new Intl.DateTimeFormat("pl-PL", { dateStyle: "medium", timeStyle: "short" }).format(item.at);
      text.append(name, when);
      const actions = document.createElement("div");
      actions.className = "actions";
      const loadBtn = document.createElement("button");
      loadBtn.type = "button";
      loadBtn.className = "ghost";
      loadBtn.textContent = "Wczytaj";
      loadBtn.addEventListener("click", () => {
        state = normalize(item.snapshot);
        fxKey = "";
        periodSig = "";
        nightSig = "";
        pushForm();
        persist();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "ghost";
      deleteBtn.textContent = "Usuń";
      deleteBtn.addEventListener("click", () => {
        writeSaves(loadSaves().filter((saved) => saved.id !== item.id));
        saveSig = "";
        paintSaves();
      });
      actions.append(loadBtn, deleteBtn);
      row.append(text, actions);
      savesEl.append(row);
    }
  }

  function onNightEdit(event) {
    const field = event.target.closest("[data-field]");
    const article = event.target.closest("[data-key]");
    if (!field || !article) return;
    const key = article.dataset.key;
    const prev = state.nights[key] || { mode: "none", amount: "", over: false };
    const next = { ...prev };
    if (field.dataset.field === "mode") {
      next.mode = field.value;
      article.dataset.mode = field.value;
    }
    if (field.dataset.field === "amount") next.amount = field.value;
    if (field.dataset.field === "over") next.over = field.checked;
    state.nights[key] = next;
    persist();
    const result = repaint();
    maybeFx(result);
  }

  periodsEl.addEventListener("change", (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || !input.dataset.meal) return;
    const idx = input.dataset.idx;
    const prev = state.meals[idx] || { s: false, o: false, k: false };
    state.meals[idx] = { ...prev, [input.dataset.meal]: input.checked };
    persist();
    render();
  });
  nightsEl.addEventListener("change", onNightEdit);
  nightsEl.addEventListener("input", onNightEdit);

  form.addEventListener("submit", (event) => event.preventDefault());
  form.querySelectorAll('input[name="mode"]').forEach((input) => {
    input.addEventListener("change", () => {
      if (!input.checked) return;
      state.mode = input.value;
      persist();
      render();
    });
  });
  startEl.addEventListener("input", () => {
    state.start = startEl.value;
    persist();
    render();
  });
  endEl.addEventListener("input", () => {
    state.end = endEl.value;
    persist();
    render();
  });
  filterEl.addEventListener("input", () => {
    state.filter = filterEl.value;
    fillCountries();
    persist();
    render();
  });
  countryEl.addEventListener("change", () => {
    state.countryId = countryEl.value;
    fxKey = "";
    persist();
    render();
  });
  cityEl.addEventListener("change", () => {
    state.city = cityEl.value;
    nightSig = "";
    persist();
    render();
  });
  localEl.addEventListener("change", () => {
    state.local = localEl.checked;
    localZ.checked = state.local;
    persist();
    render();
  });
  localZ.addEventListener("change", () => {
    state.local = localZ.checked;
    localEl.checked = state.local;
    persist();
    render();
  });
  carEl.addEventListener("change", () => {
    state.car = carEl.checked;
    persist();
    render();
  });
  stationEl.addEventListener("change", () => {
    state.station = stationEl.value;
    persist();
    render();
  });
  kmOn.addEventListener("change", () => {
    state.kmOn = kmOn.checked;
    persist();
    render();
  });
  kmEl.addEventListener("input", () => {
    state.km = kmEl.value;
    persist();
    render();
  });
  vehicleEl.addEventListener("change", () => {
    state.vehicle = vehicleEl.value;
    persist();
    render();
  });
  document.querySelector("#lump-all").addEventListener("click", () => {
    const result = evaluate();
    if (!result.ok) return;
    for (const night of result.nights) {
      const prev = state.nights[night.key] || { mode: "none", amount: "", over: false };
      state.nights[night.key] = { ...prev, mode: "lump" };
    }
    nightSig = "";
    persist();
    render();
  });
  document.querySelector("#save").addEventListener("click", () => {
    const saves = loadSaves();
    saves.unshift({
      id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
      at: Date.now(),
      label: autoLabel(),
      snapshot: state,
    });
    writeSaves(saves);
    saveSig = "";
    paintSaves();
    copyNote.textContent = "Zapisane w tej przeglądarce.";
  });
  document.querySelector("#reset").addEventListener("click", () => {
    state = defaultState();
    fxKey = "";
    periodSig = "";
    nightSig = "";
    pushForm();
    persist();
    render();
  });
  document.querySelector("#copy").addEventListener("click", async () => {
    const text = settlementText(evaluate());
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      document.body.append(area);
      area.select();
      ok = document.execCommand("copy");
      area.remove();
    }
    copyNote.textContent = ok ? "Skopiowane." : "Nie udało się skopiować. Zaznacz sumę ręcznie.";
  });
  fxRefresh.addEventListener("click", () => {
    const result = evaluate();
    if (!result.ok || result.currency === "PLN") return;
    fxKey = result.currency;
    refreshFx(result.currency, true);
  });

  pushForm();
  render();
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
}
