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

const choice = (options: readonly string[], message: string) =>
  z
    .string()
    .trim()
    .refine((value) => (options as readonly string[]).includes(value), { message });

export const calculatorSchema = z.object({
  businessType: choice(businessTypeOptions, "Select a business type."),
  timeInBusiness: choice(timeInBusinessOptions, "Select how long the business has been operating."),
  cashFlowGap: choice(cashFlowGapOptions, "Select the biggest cash flow gap."),
  estimatedGapAmount: choice(estimatedGapAmountOptions, "Select an estimated amount."),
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
