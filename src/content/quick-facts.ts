import type { RouteInfo } from "@/config/urls";
import { sar, type Fare } from "./prices";

/**
 * Short, checkable answers shown at the top of every route page.
 * Only facts with a source in docs/source-verification.md, or confirmed by the owner,
 * belong here. No journey times or prices until the owner approves them.
 */
const otherNames: Record<string, string> = {
  Makkah: "Mecca", Madinah: "Medina", Buraydah: "Buraidah, Buraida", Unaizah: "Onaizah, Unayzah",
  Khobar: "Al Khobar", Qassim: "Al Qassim, Gassim",
};

/** Road, crossing or alternative for the part of the journey outside Riyadh. */
const corridor: Record<string, { road: string; rail?: string; drive?: string }> = {
  Dammam: { road: "Riyadh–Dammam Expressway (Highway 40)", rail: "Passenger trains also run between Riyadh and Dammam", drive: "About 400 km; usually around 4 hours, depending on traffic and stops" },
  Khobar: { road: "Riyadh–Dammam Expressway, then south into Khobar", drive: "About 420 km; usually around 4 to 4½ hours, depending on traffic and stops" },
  Qassim: { road: "Highway 65 north-west via Al Majma'ah", rail: "The northern railway has a Qassim station", drive: "About 320 to 350 km to Buraydah, further for other towns; usually around 3½ to 4 hours" },
  Buraydah: { road: "Highway 65, joining Highway 60 into Buraydah", rail: "The northern railway has a Qassim station" },
  Unaizah: { road: "Highway 65 to Qassim, then south to Unaizah" },
  Jeddah: { road: "West via Taif; the route must keep to Makkah access rules", drive: "About 950 km; usually around 9 to 10 hours of driving, plus stops" },
  Makkah: { road: "Highway 40 west via Taif", drive: "About 870 km; usually around 8½ to 9 hours of driving, plus stops" },
  Madinah: { road: "Highway 65 to Qassim, then Highway 60 to Madinah" },
  Bahrain: { road: "King Fahd Causeway from Khobar; the causeway toll is included in the fare" },
  Doha: { road: "Salwa (Saudi side) and Abu Samra (Qatari side), Qatar's only land crossing" },
  Dubai: { road: "Al Batha (Saudi side) and Al Ghuwaifat (UAE side), then through Abu Dhabi emirate" },
  "Abu Dhabi": { road: "Al Batha (Saudi side) and Al Ghuwaifat (UAE side)" },
  Kuwait: { road: "Al Khafji–Nuwaiseeb on the coast, or Al Ruqi–Salmi inland" },
  Muscat: { road: "The Rub al Khali crossing near Ibri, or through the UAE" },
};
const between: Record<string, { road: string; rail?: string; drive?: string }> = {
  "Jeddah-Makkah": { road: "Highway 40 between Jeddah and Makkah", rail: "Haramain High Speed Railway; Makkah station is in Ar Rusayfah" },
  "Makkah-Madinah": { road: "The expressway between the two holy cities", rail: "Haramain High Speed Railway links both cities" },
  "Jeddah-Madinah": { road: "The expressway north to Madinah", rail: "Haramain High Speed Railway, including a station at Jeddah airport" },
  "Bahrain-Dammam": { road: "King Fahd Causeway, landing at Khobar; the causeway toll is included in the fare" },
};

const pairKey = (a: string, b: string) => [`${a}-${b}`, `${b}-${a}`].find((k) => k in between);

export function quickFacts(route: RouteInfo, prices?: Fare[]): [string, string][] {
  const far = route.direction === "outbound" ? route.destination : route.origin;
  const key = route.direction === "between" ? pairKey(route.origin, route.destination) : null;
  const info = key ? between[key] : corridor[far];
  const names = [route.origin, route.destination].filter((c) => otherNames[c]).map((c) => `${c}: ${otherNames[c]}`);
  const crossesBorder = route.fromCountry !== route.toCountry;
  const holy = [route.origin, route.destination].includes("Makkah");

  const facts: [string, string][] = [["Service", "Private car for your party only, door to door"]];
  if (prices?.length) facts.push(["Fares", `From ${sar(Math.min(...prices.map((p) => p.from)))} one-way for the whole vehicle, fuel and tolls included`]);
  if (info) facts.push([crossesBorder ? "Border crossing" : "Road", info.road]);
  if (info?.drive) facts.push(["Distance and time", info.drive]);
  if (info?.rail) facts.push(["Rail alternative", info.rail]);
  if (crossesBorder) facts.push(["Documents", route.toCountry === "Saudi Arabia" ? "Valid travel documents and Saudi entry permission; check Absher Travel for Visitors" : "Valid travel documents and entry permission for every passenger"]);
  if (holy) facts.push(["Makkah access", "Only Muslims may enter the Sacred Area; seasonal restrictions apply"]);
  facts.push(["Vehicles", "Sedan up to 4 passengers, SUV or GMC up to 6, Hyundai Staria van up to 7"]);
  facts.push(["Payment", "After the journey, to the driver: cash, bank transfer, card or STC Pay"]);
  facts.push(["Cancellation", "Free until 24 hours before pickup"]);
  if (names.length) facts.push(["Also spelled", names.join("; ")]);
  return facts;
}
