import { z } from "zod";

export const businessTypeOptions = [
  "Owner-operator / small fleet",
  "Construction contractor / subcontractor",
  "Other",
] as const;

export const timeInBusinessOptions = [
  "Less than 6 months",
  "6–12 months",
  "1–2 years",
  "2+ years",
] as const;

export const cashFlowGapOptions = [
  "Fuel / operating expenses",
  "Repairs or maintenance",
  "Slow pay",
  "Retainage or slow draws",
  "Payroll / drivers",
  "Equipment or down payment",
  "Other",
] as const;

export const estimatedGapAmountOptions = [
  "Under $10k",
  "$10k–$25k",
  "$25k–$50k",
  "$50k–$100k",
  "$100k+",
  "Not sure",
] as const;

export const daysToGetPaidOptions = ["15", "30", "45", "60+"] as const;

export type EstimatedGapAmount = (typeof estimatedGapAmountOptions)[number];

const MONEY_MAX = 100_000_000;

export function parseMoney(value: string): number | null {
  const cleaned = value.trim().replace(/[$,\s]/g, "");
  if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) return null;
  const amount = Number(cleaned);
  if (!Number.isFinite(amount) || amount > MONEY_MAX) return null;
  return amount;
}

export function daysUsed(value: string): number | null {
  if (value === "15" || value === "30" || value === "45") return Number(value);
  if (value === "60+") return 60;
  return null;
}

export function gapBucket(midpoint: number): EstimatedGapAmount {
  if (midpoint < 10_000) return "Under $10k";
  if (midpoint < 25_000) return "$10k–$25k";
  if (midpoint < 50_000) return "$25k–$50k";
  if (midpoint < 100_000) return "$50k–$100k";
  return "$100k+";
}

export function formatDollars(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

export function estimateGap(input: { monthlyCosts: number; daysToGetPaid: string; coveredAmount: number }) {
  const days = daysUsed(input.daysToGetPaid);
  if (days == null) return null;
  const scaledCosts = input.monthlyCosts * (days / 30);
  const midpoint = Math.max(0, scaledCosts - input.coveredAmount);
  return {
    days,
    midpoint,
    low: midpoint * 0.8,
    high: midpoint * 1.2,
    bucket: gapBucket(midpoint),
  };
}

const choice = (options: readonly string[], message: string) =>
  z
    .string()
    .trim()
    .refine((value) => (options as readonly string[]).includes(value), { message });

const moneyField = (required: boolean, emptyMessage: string) =>
  z
    .string()
    .trim()
    .superRefine((value, ctx) => {
      if (!value) {
        if (required) ctx.addIssue({ code: "custom", message: emptyMessage });
        return;
      }
      if (parseMoney(value) == null) {
        ctx.addIssue({ code: "custom", message: "Enter a dollar amount, like 12000." });
      }
    });

export const calculatorSchema = z.object({
  businessType: choice(businessTypeOptions, "Select a business type."),
  monthlyDeposits: moneyField(true, "Enter typical monthly revenue or average deposits."),
  daysToGetPaid: choice(daysToGetPaidOptions, "Select average days to get paid."),
  monthlyCosts: moneyField(true, "Enter monthly costs that are due before you get paid."),
  coveredAmount: moneyField(false, ""),
  timeInBusiness: choice(timeInBusinessOptions, "Select how long the business has been operating."),
  cashFlowGap: choice(cashFlowGapOptions, "Select the biggest cash flow gap."),
  license: z.string().trim().max(80, "Keep this to 80 characters or fewer."),
  name: z.string().trim().min(2, "Enter your name.").max(80, "Name must be 80 characters or fewer."),
  businessName: z
    .string()
    .trim()
    .min(2, "Enter the business name.")
    .max(120, "Business name must be 120 characters or fewer."),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+().\-\s]+$/, "Use digits and standard phone characters only.")
    .refine((value) => value.replace(/\D/g, "").length >= 10, "Enter a phone number with at least 10 digits.")
    .refine((value) => value.replace(/\D/g, "").length <= 15, "That phone number looks too long."),
  email: z.string().trim().email("Enter a valid email address.").max(120, "Email must be 120 characters or fewer."),
});

export type CalculatorInput = z.infer<typeof calculatorSchema>;
