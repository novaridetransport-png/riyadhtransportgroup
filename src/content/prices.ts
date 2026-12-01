import type { PagePath } from "@/config/urls";

/** One vehicle option and its lowest one-way fare in SAR. */
export interface Fare { vehicle: string; example: string; from: number }

/**
 * Starting fares confirmed by the owner. Add a route only when the owner gives its prices.
 * Riyadh to Dammam confirmed 1 December 2026; the owner confirmed the same fares for Dammam to Riyadh.
 */
const riyadhDammam: Fare[] = [
    { vehicle: "Sedan", example: "Standard sedan", from: 500 },
    { vehicle: "Mid-size SUV", example: "Mid-size SUV", from: 700 },
    { vehicle: "Van", example: "Hyundai Staria", from: 700 },
    { vehicle: "GMC SUV", example: "GMC full-size SUV", from: 1000 },
];

export const fares: Partial<Record<PagePath, Fare[]>> = {
  "/saudi-arabia/riyadh-to-dammam/": riyadhDammam,
  "/saudi-arabia/dammam-to-riyadh/": riyadhDammam,
};

export const sar = (n: number) => `SAR ${n.toLocaleString("en-US")}`;
