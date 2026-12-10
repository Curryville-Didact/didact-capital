import { z } from "zod";
import { industryOptions } from "@/lib/lead-schema";

export const entityTypes = ["LLC", "Corp", "Sole Prop", "Partnership"] as const;

export const creditScoreRanges = [
  "500–549",
  "550–599",
  "600–649",
  "650–699",
  "700–749",
  "750+",
] as const;

export const amountNeededOptions = [
  "Under $25K",
  "$25K-$50K",
  "$50K-$100K",
  "$100K-$250K",
  "$250K-$500K",
  "$500K+",
] as const;

export const useOfFundsOptions = [
  "Working Capital",
  "Equipment",
  "Inventory",
  "Expansion",
  "Payroll",
  "Marketing",
  "Refinance Debt",
  "Other",
] as const;

export const howSoonOptions = [
  "Immediately",
  "Within 1 week",
  "Within 1 month",
  "1-3 months",
  "Just exploring",
] as const;

export const powerUnitOptions = ["1", "2–5", "6–10", "11+"] as const;

export const truckingFundUseOptions = [
  "Equipment / truck or trailer",
  "Repairs",
  "Fuel",
  "Insurance",
  "Other working capital",
] as const;

export const ownerTitles = ["Owner", "Co-Owner"] as const;

export function plainDashes(value: string) {
  return value.replace(/[–—]/g, "-");
}

function selectOption(options: readonly string[], message: string) {
  const allowed = new Set(options.map(plainDashes));
  return z
    .string()
    .trim()
    .transform(plainDashes)
    .refine((value) => allowed.has(value), { message });
}

export const MAX_STATEMENT_BYTES = 10 * 1024 * 1024;
export const MIN_STATEMENTS = 3;
export const MAX_STATEMENTS = 5;

const requiredText = (label: string, max = 120) =>
  z.string().trim().min(1, `Enter ${label}.`).max(max, `${label} must be ${max} characters or fewer.`);

const stateCode = z
  .string()
  .trim()
  .regex(/^[A-Za-z]{2}$/, "Use a 2-letter state code.")
  .transform((value) => value.toUpperCase());

const postalCode = z
  .string()
  .trim()
  .regex(/^\d{5}(-\d{4})?$/, "Enter a 5-digit ZIP code.");

const phone = z
  .string()
  .trim()
  .regex(/^[0-9+().\-\s]+$/, "Use digits and standard phone characters only.")
  .refine((value) => value.replace(/\D/g, "").length >= 10, "Enter a phone number with at least 10 digits.")
  .refine((value) => value.replace(/\D/g, "").length <= 15, "That phone number looks too long.");

const pastDate = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `Enter ${label}.`)
    .refine((value) => !Number.isNaN(Date.parse(value)), `Enter a valid ${label}.`)
    .refine((value) => new Date(value) <= new Date(), `${label} cannot be in the future.`);

const carrierNumber = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `Enter the ${label}.`)
    .max(20, `${label} must be 20 characters or fewer.`)
    .regex(/^[A-Za-z0-9-]+$/, `Use letters, numbers, and hyphens for the ${label}.`);

const ownershipPercentageText = z
  .string()
  .trim()
  .regex(/^\d{1,3}$/, "Enter an ownership percentage from 1 to 100.")
  .refine((value) => {
    const percentage = Number(value);
    return percentage >= 1 && percentage <= 100;
  }, "Enter an ownership percentage from 1 to 100.");

const businessFieldsSchema = z.object({
  legalBusinessName: requiredText("the legal business name", 160),
  dba: z.string().trim().max(160, "DBA must be 160 characters or fewer."),
  entityType: selectOption(entityTypes, "Select an entity type."),
  ein: z
    .string()
    .trim()
    .regex(/^\d{2}-?\d{7}$/, "Enter an EIN as 9 digits (XX-XXXXXXX)."),
  mcNumber: z
    .string()
    .trim()
    .max(20, "MC number must be 20 characters or fewer.")
    .refine((value) => value === "" || /^[A-Za-z0-9-]+$/.test(value), "Use letters, numbers, and hyphens for the MC number."),
  dotNumber: carrierNumber("DOT number"),
  businessStartDate: pastDate("the business start date"),
  industry: selectOption(industryOptions, "Select an industry."),
  street: requiredText("the street address", 160),
  city: requiredText("the city", 80),
  state: stateCode,
  postalCode,
  phone,
  email: z.string().trim().email("Enter a valid email address.").max(120),
});

function requireMcNumberForTrucking(value: { industry: string; mcNumber: string }, ctx: z.RefinementCtx) {
  const industry = value.industry.toLowerCase();
  const needsMcNumber = industry.includes("trucking") || industry.includes("transportation");
  if (!needsMcNumber || value.mcNumber.trim()) return;
  ctx.addIssue({
    code: z.ZodIssueCode.custom,
    path: ["mcNumber"],
    message: "Enter the MC number.",
  });
}

export const businessStepSchema = businessFieldsSchema.superRefine(requireMcNumberForTrucking);

const ownerFieldsSchema = z.object({
  ownerName: requiredText("the owner's full legal name", 120),
  ssn: z
    .string()
    .trim()
    .regex(/^\d{3}-?\d{2}-?\d{4}$/, "Enter a 9-digit Social Security number.")
    .refine((value) => {
      const digits = value.replace(/\D/g, "");
      return !/^(\d)\1{8}$/.test(digits) && !digits.startsWith("000") && !digits.startsWith("666") && digits.slice(3, 5) !== "00" && !digits.endsWith("0000");
    }, "Enter a valid Social Security number."),
  dateOfBirth: pastDate("the date of birth").refine((value) => {
    const born = new Date(value);
    const cutoff = new Date();
    cutoff.setFullYear(cutoff.getFullYear() - 18);
    return born <= cutoff;
  }, "The owner must be at least 18."),
  homeStreet: requiredText("the home street address", 160),
  homeCity: requiredText("the home city", 80),
  homeState: stateCode,
  homePostalCode: postalCode,
  ownershipPercentage: z
    .union([z.number(), z.string()])
    .transform((value) => (typeof value === "number" ? value : Number(value.replace(/%/g, "").trim())))
    .pipe(
      z
        .number({ invalid_type_error: "Enter an ownership percentage." })
        .min(1, "Ownership must be at least 1%.")
        .max(100, "Ownership cannot be more than 100%."),
    ),
  creditScoreRange: selectOption(creditScoreRanges, "Select a credit score range."),
  ownerTwoName: z.string().trim().max(120, "Name must be 120 characters or fewer."),
  ownerTwoTitle: z.string().trim(),
  ownerTwoOwnershipPercentage: z.string().trim(),
  ownerTwoPhone: z.string().trim().max(40, "Phone must be 40 characters or fewer."),
  ownerTwoAuthorizedSigner: z.boolean(),
  ownerThreeName: z.string().trim().max(120, "Name must be 120 characters or fewer."),
  ownerThreeTitle: z.string().trim(),
  ownerThreeOwnershipPercentage: z.string().trim(),
  ownerThreePhone: z.string().trim().max(40, "Phone must be 40 characters or fewer."),
  ownerThreeAuthorizedSigner: z.boolean(),
});

export const ownerStepSchema = ownerFieldsSchema.superRefine((owner, ctx) => {
  refineAdditionalOwner(owner, "ownerTwo", ctx);
  refineAdditionalOwner(owner, "ownerThree", ctx);
});

function refineAdditionalOwner(
  owner: {
    ownerTwoName: string;
    ownerTwoTitle: string;
    ownerTwoOwnershipPercentage: string;
    ownerTwoPhone: string;
    ownerTwoAuthorizedSigner: boolean;
    ownerThreeName: string;
    ownerThreeTitle: string;
    ownerThreeOwnershipPercentage: string;
    ownerThreePhone: string;
    ownerThreeAuthorizedSigner: boolean;
  },
  prefix: "ownerTwo" | "ownerThree",
  ctx: z.RefinementCtx,
) {
  const name = owner[`${prefix}Name`];
  const title = owner[`${prefix}Title`];
  const percentage = owner[`${prefix}OwnershipPercentage`];
  const ownerPhone = owner[`${prefix}Phone`];
  const authorizedSigner = owner[`${prefix}AuthorizedSigner`];
  if (!name && !title && !percentage && !ownerPhone && !authorizedSigner) return;

  if (name.length < 2) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: [`${prefix}Name`], message: "Enter the owner's full name." });
  }
  if (!ownerTitles.includes(title as (typeof ownerTitles)[number])) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: [`${prefix}Title`], message: "Select Owner or Co-Owner." });
  }
  const percentageResult = ownershipPercentageText.safeParse(percentage);
  if (!percentageResult.success) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: [`${prefix}OwnershipPercentage`],
      message: percentageResult.error.issues[0]?.message ?? "Enter an ownership percentage from 1 to 100.",
    });
  }
  if (ownerPhone) {
    const phoneResult = phone.safeParse(ownerPhone);
    if (!phoneResult.success) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: [`${prefix}Phone`],
        message: phoneResult.error.issues[0]?.message ?? "Enter a valid phone number.",
      });
    }
  }
}

const optionalSelect = (options: readonly string[], message: string) => {
  const allowed = new Set(["", ...options.map(plainDashes)]);
  return z
    .string()
    .trim()
    .transform(plainDashes)
    .refine((value) => allowed.has(value), { message });
};

export const fundingStepSchema = z.object({
  amountNeeded: selectOption(amountNeededOptions, "Select an amount."),
  useOfFunds: selectOption(useOfFundsOptions, "Select how the funds will be used."),
  howSoon: selectOption(howSoonOptions, "Select when you need funds."),
  powerUnits: optionalSelect(powerUnitOptions, "Select a power-unit range or leave it blank."),
  truckingMcDot: z
    .string()
    .trim()
    .max(40, "MC/DOT number must be 40 characters or fewer.")
    .refine(
      (value) => value === "" || /^[A-Za-z0-9\s/-]+$/.test(value),
      "Use letters, numbers, spaces, slashes, and hyphens for the MC/DOT number.",
    ),
  truckingUseOfFunds: optionalSelect(truckingFundUseOptions, "Select a primary use or leave it blank."),
});

export const statementSchema = z.object({
  name: z
    .string()
    .trim()
    .regex(/^[A-Za-z0-9][A-Za-z0-9._-]{0,160}\.pdf$/, "Upload the statement through this form."),
  size: z.number().int().positive().max(MAX_STATEMENT_BYTES, "Each statement must be 10MB or smaller."),
});

export const statementsSchema = z
  .array(statementSchema)
  .min(MIN_STATEMENTS, "Upload at least 3 months of bank statements.")
  .max(MAX_STATEMENTS, "Upload no more than 5 statements.");

const signatureSchema = z
  .string()
  .trim()
  .refine((value) => value.startsWith("data:image/png;base64,"), "Draw your signature.")
  .refine((value) => value.length <= 700_000, "The signature image is too large.");

export const submitApplicationSchema = businessFieldsSchema
  .merge(ownerFieldsSchema)
  .merge(fundingStepSchema)
  .extend({
    statements: statementsSchema,
    signature: signatureSchema,
    certified: z.literal(true, {
      errorMap: () => ({ message: "Certify that the information is true and correct." }),
    }),
  })
  .superRefine((application, ctx) => {
    requireMcNumberForTrucking(application, ctx);
    refineAdditionalOwner(application, "ownerTwo", ctx);
    refineAdditionalOwner(application, "ownerThree", ctx);
  });

export type BusinessStep = z.infer<typeof businessStepSchema>;
export type StatementFile = z.infer<typeof statementSchema>;
export type ApplicationInput = z.infer<typeof submitApplicationSchema>;

const additionalOwnerSchema = z
  .object({
    ownerTwoName: z.string().trim().max(120, "Name must be 120 characters or fewer."),
    ownerTwoTitle: z.string().trim(),
    ownerTwoOwnershipPercentage: z.string().trim(),
    ownerTwoPhone: z.string().trim().max(40, "Phone must be 40 characters or fewer."),
    ownerTwoAuthorizedSigner: z.boolean(),
    ownerThreeName: z.string().trim().max(120, "Name must be 120 characters or fewer."),
    ownerThreeTitle: z.string().trim(),
    ownerThreeOwnershipPercentage: z.string().trim(),
    ownerThreePhone: z.string().trim().max(40, "Phone must be 40 characters or fewer."),
    ownerThreeAuthorizedSigner: z.boolean(),
  })
  .superRefine((owner, ctx) => {
    refineAdditionalOwner(owner, "ownerTwo", ctx);
    refineAdditionalOwner(owner, "ownerThree", ctx);
  });

export function additionalOwnerFieldErrors(value: unknown) {
  const parsed = additionalOwnerSchema.safeParse(value);
  return parsed.success ? {} : fieldErrors(parsed.error);
}

export function fieldErrors(error: z.ZodError) {
  const flattened = error.flatten().fieldErrors;
  const messages: Record<string, string> = {};
  for (const [key, value] of Object.entries(flattened)) {
    if (value?.[0]) messages[key] = value[0];
  }
  return messages;
}

export function formatAddress(street: string, city: string, state: string, postalCodeValue: string) {
  return `${street.trim()}, ${city.trim()}, ${state.trim().toUpperCase()} ${postalCodeValue.trim()}`;
}

export function applicationId(now = new Date()) {
  const day = now.toISOString().slice(0, 10).replace(/-/g, "");
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(4));
  let suffix = "";
  for (const byte of bytes) suffix += alphabet[byte % alphabet.length];
  return `DC-${day}-${suffix}`;
}
