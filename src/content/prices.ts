import type { PagePath } from "@/config/urls";

/** One vehicle option and its lowest one-way fare in SAR. */
export interface Fare { vehicle: string; example: string; from: number }

/** Owner confirmed 2 December 2026. */
export const included = "Fuel, road tolls and the driver are included.";
export const seatsFor: Record<string, string> = { Sedan: "Up to 4 passengers", "Mid-size SUV": "Up to 6 passengers", Van: "Up to 7 passengers", "GMC SUV": "Up to 6 passengers" };

/**
 * Starting fares confirmed by the owner. Add a route only when the owner gives its prices.
 * Riyadh to Dammam confirmed 1 December 2026, the same both ways. Khobar is SAR 50 more per vehicle, both ways.
 */
const riyadhDammam: Fare[] = [
    { vehicle: "Sedan", example: "Standard sedan", from: 500 },
    { vehicle: "Mid-size SUV", example: "Mid-size SUV", from: 700 },
    { vehicle: "Van", example: "Hyundai Staria", from: 700 },
    { vehicle: "GMC SUV", example: "GMC full-size SUV", from: 1000 },
];

const riyadhQassim: Fare[] = [
  { vehicle: "Sedan", example: "Standard sedan", from: 500 },
  { vehicle: "GMC SUV", example: "GMC full-size SUV", from: 1200 },
];

const riyadhWest: Fare[] = [
  { vehicle: "Sedan", example: "Standard sedan", from: 1200 },
  { vehicle: "Van", example: "Hyundai Staria", from: 1500 },
  { vehicle: "GMC SUV", example: "GMC full-size SUV", from: 2500 },
];

const riyadhKhobar: Fare[] = riyadhDammam.map((f) => ({ ...f, from: f.from + 50 }));

export const fares: Partial<Record<PagePath, Fare[]>> = {
  "/saudi-arabia/riyadh-to-dammam/": riyadhDammam,
  "/saudi-arabia/dammam-to-riyadh/": riyadhDammam,
  "/saudi-arabia/riyadh-to-khobar/": riyadhKhobar,
  "/saudi-arabia/khobar-to-riyadh/": riyadhKhobar,
  // Owner confirmed 3 December 2026, both ways: sedan and GMC (large SUV).
  "/saudi-arabia/riyadh-to-qassim/": riyadhQassim,
  "/saudi-arabia/qassim-to-riyadh/": riyadhQassim,
  // Owner confirmed 3 December 2026, from Riyadh only so far.
  "/saudi-arabia/riyadh-to-makkah/": riyadhWest,
  "/saudi-arabia/riyadh-to-jeddah/": riyadhWest,
  "/saudi-arabia/riyadh-to-madinah/": riyadhWest,
  // Airport to any Riyadh address; owner confirmed 2 December 2026.
  "/services/airport-transfers/riyadh-airport/": [
    { vehicle: "Sedan", example: "Standard sedan", from: 200 },
    { vehicle: "Mid-size SUV", example: "Mid-size SUV", from: 250 },
    { vehicle: "Van", example: "Hyundai Staria", from: 250 },
    { vehicle: "GMC SUV", example: "GMC full-size SUV", from: 350 },
  ],
};

export const sar = (n: number) => `SAR ${n.toLocaleString("en-US")}`;
