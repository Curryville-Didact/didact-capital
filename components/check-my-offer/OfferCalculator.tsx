"use client";

import { useState } from "react";

const products = ["Merchant cash advance", "Term loan", "Revenue-based financing"] as const;

type Product = (typeof products)[number];

type FormValues = {
  advanceAmount: string;
  factorRate: string;
  termMonths: string;
  product: Product | "";
};

type OfferResult = {
  totalPayback: number;
  totalCost: number;
  monthlyPayment: number;
  effectiveApr: number;
};

const emptyForm: FormValues = {
  advanceAmount: "",
  factorRate: "",
  termMonths: "",
  product: "",
};

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function OfferCalculator() {
  const [values, setValues] = useState<FormValues>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [result, setResult] = useState<OfferResult | null>(null);

  const update = (key: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateOffer(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setResult(null);
      return;
    }

    const advance = Number(values.advanceAmount);
    const factor = Number(values.factorRate);
    const term = Number(values.termMonths);
    const totalPayback = advance * factor;
    const totalCost = totalPayback - advance;
    setResult({
      totalPayback,
      totalCost,
      monthlyPayment: totalPayback / term,
      effectiveApr: approximateEffectiveApr(advance, totalCost, term),
    });
  };

  return (
    <section className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-600">Offer check</p>
      <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy-900 dark:text-sand-50 sm:text-4xl">
        Check my offer
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-mute dark:text-sand-200">
        Estimate the total payback, cost, and approximate annualized cost from the numbers in an offer you already have.
      </p>

      <form className="mt-8 rounded-xl border border-sand-200 bg-white p-5 shadow-sm dark:border-navy-700 dark:bg-navy-900 sm:p-7" onSubmit={onSubmit} noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Advance amount" id="advanceAmount" error={errors.advanceAmount}>
            <input
              id="advanceAmount"
              className={inputClass(errors.advanceAmount)}
              inputMode="decimal"
              type="number"
              min={0}
              step="0.01"
              value={values.advanceAmount}
              onChange={(event) => update("advanceAmount", event.target.value)}
            />
          </Field>
          <Field label="Factor rate" id="factorRate" error={errors.factorRate} hint="Use a decimal such as 1.30.">
            <input
              id="factorRate"
              className={inputClass(errors.factorRate)}
              inputMode="decimal"
              type="number"
              min={1}
              step="0.01"
              value={values.factorRate}
              onChange={(event) => update("factorRate", event.target.value)}
            />
          </Field>
          <Field label="Payback term in months" id="termMonths" error={errors.termMonths}>
            <input
              id="termMonths"
              className={inputClass(errors.termMonths)}
              inputMode="decimal"
              type="number"
              min={1}
              step="1"
              value={values.termMonths}
              onChange={(event) => update("termMonths", event.target.value)}
            />
          </Field>
          <Field label="Product" id="product" error={errors.product}>
            <select
              id="product"
              className={inputClass(errors.product)}
              value={values.product}
              onChange={(event) => update("product", event.target.value)}
            >
              <option value="">Select a product</option>
              {products.map((product) => (
                <option key={product} value={product}>
                  {product === "Merchant cash advance"
                    ? "Merchant cash advance (purchase of future receivables, not a loan)"
                    : product}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <button type="submit" className="btn-navy mt-5">
          Calculate
        </button>
      </form>

      {result ? (
        <div className="mt-6 rounded-xl border border-sand-200 bg-white p-5 shadow-sm dark:border-navy-700 dark:bg-navy-900 sm:p-7" aria-live="polite">
          <h2 className="font-serif text-2xl font-semibold text-navy-900 dark:text-sand-50">Your estimate</h2>
          <dl className="mt-5 grid gap-5 sm:grid-cols-2">
            <Result label="Total payback" value={currency.format(result.totalPayback)} />
            <Result label="Total cost" value={currency.format(result.totalCost)} />
            <Result label="Average monthly repayment (illustrative)" value={currency.format(result.monthlyPayment)} />
            <div className="sm:col-span-2">
              <Result
                label="Estimated annualized cost (not an APR)"
                value={formatApr(result.effectiveApr)}
                emphasis
                note="Simple estimate: assumes the advance is received in full on day one, the total payback is repaid in equal monthly payments over the term you entered, and no fees, true-ups, or early payoff. Actual repayment may be daily or weekly or vary with sales, which changes the annualized cost. This is not an APR under federal or state law."
              />
            </div>
          </dl>
          <EstimateDisclaimer className="mt-6" />
        </div>
      ) : null}

      <div className="mt-8">
        <div className="flex items-start gap-3">
          <input id="qualify-consent" type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-navy-900" />
          <label htmlFor="qualify-consent" className="text-sm leading-relaxed text-navy-900 dark:text-sand-100">
            By checking this box and clicking See If I Qualify, I authorize Didact Capital (Surplus Savvy LLC) to contact me
            at the number above by call and text message, including using automated technology and prerecorded or
            artificial voice, about financing options and related services. Consent is not a condition of receiving any
            service. Message and data rates may apply; reply STOP to opt out. See our{" "}
            <a
              href="/privacy"
              className="font-semibold underline decoration-gold-500/70 underline-offset-4"
            >
              Privacy Policy
            </a>{" "}
            and{" "}
            <a href="/terms" className="font-semibold underline decoration-gold-500/70 underline-offset-4">
              Terms
            </a>
            .
          </label>
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <button
            type="button"
            className="btn-primary w-full sm:w-auto"
            onClick={() => {
              console.log({
                advanceAmount: values.advanceAmount,
                factorRate: values.factorRate,
                termMonths: values.termMonths,
                product: values.product,
              });
            }}
          >
            See If I Qualify
          </button>
          <a
            href="/privacy"
            className="text-sm font-semibold text-navy-900 underline decoration-gold-500/70 underline-offset-4 dark:text-sand-50"
          >
            Privacy Policy
          </a>
          <a
            href="/terms"
            className="text-sm font-semibold text-navy-900 underline decoration-gold-500/70 underline-offset-4 dark:text-sand-50"
          >
            Terms
          </a>
        </div>
        <p className="mt-3 text-sm font-semibold text-navy-900 dark:text-sand-50">No obligation. Terms set by funders.</p>
        <EstimateDisclaimer className="mt-3" />
        <p className="mt-3 text-sm leading-relaxed text-mute dark:text-sand-300">
          We do not guarantee approval, rates, terms, or funding timelines.
        </p>
        <div className="mt-4 space-y-2 text-xs leading-relaxed text-mute dark:text-sand-300">
          <p>We&apos;ll share your information only with funders you approve.</p>
          <p>
            Submitting this form does not involve a credit check by Didact Capital. Funders may run a soft or hard credit
            inquiry, with your authorization, as part of their review.
          </p>
          <p>
            Didact Capital is a broker, not a lender or funder. We may be compensated by funders when you take an offer.
          </p>
          <p>Didact Capital, 12828 Oak Park Boulevard, Garfield Heights, OH 44125 · 216-450-2766</p>
        </div>
      </div>
    </section>
  );
}

function approximateEffectiveApr(advance: number, totalCost: number, termMonths: number) {
  return (2 * 12 * totalCost) / (advance * (termMonths + 1));
}

function validateOffer(values: FormValues) {
  const errors: Partial<Record<keyof FormValues, string>> = {};
  const advance = Number(values.advanceAmount);
  const factor = Number(values.factorRate);
  const term = Number(values.termMonths);

  if (values.advanceAmount.trim() === "" || !Number.isFinite(advance) || advance <= 0) {
    errors.advanceAmount = advance < 0 ? "Advance amount cannot be negative." : "Enter an advance amount greater than zero.";
  }
  if (values.factorRate.trim() === "" || !Number.isFinite(factor) || factor < 1) {
    errors.factorRate = factor < 0 ? "Factor rate cannot be negative." : "Factor rate must be at least 1.";
  }
  if (values.termMonths.trim() === "" || !Number.isFinite(term) || term <= 0) {
    errors.termMonths = term < 0 ? "Payback term cannot be negative." : "Enter a payback term of at least 1 month.";
  }
  if (!values.product) errors.product = "Select a product type.";
  return errors;
}

function formatApr(rate: number) {
  return `${(rate * 100).toFixed(1)}%`;
}

function EstimateDisclaimer({ className }: { className?: string }) {
  return (
    <p className={`text-xs leading-relaxed text-mute dark:text-sand-300 ${className ?? ""}`}>
      <strong className="font-semibold text-navy-900 dark:text-sand-50">Estimate only.</strong> This calculation uses only
      the numbers you entered and the simplifying assumptions above. It is not an offer, quote, commitment, or approval,
      and it is not an APR or a disclosure required by any state or federal law. Didact Capital is a broker that
      introduces businesses to independent funders; we are not a lender and do not make credit decisions. Actual amounts,
      pricing, and terms are set solely by the funder and may differ materially. Merchant cash advances are purchases of
      future receivables, not loans. This is not legal, tax, or financial advice.
    </p>
  );
}

function Result({
  label,
  value,
  emphasis = false,
  note,
}: {
  label: string;
  value: string;
  emphasis?: boolean;
  note?: string;
}) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wide text-mute dark:text-sand-300">{label}</dt>
      <dd className={`mt-1 font-semibold text-navy-900 dark:text-white ${emphasis ? "font-serif text-4xl" : "font-serif text-3xl"}`}>{value}</dd>
      {note ? <p className="mt-2 text-xs font-normal leading-relaxed text-mute dark:text-sand-300">{note}</p> : null}
    </div>
  );
}

function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-navy-900 dark:text-sand-50">
        {label}
      </label>
      {children}
      {hint ? <p className="mt-1.5 text-sm text-mute dark:text-sand-300">{hint}</p> : null}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function inputClass(invalid?: string) {
  return `field-input dark:border-navy-700 dark:bg-navy-950 dark:text-sand-50 ${invalid ? "field-input-error" : ""}`;
}
