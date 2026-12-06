"use client";

import { useState } from "react";

const comparisonAprRanges = {
  termLoan: { label: "Term Loan", low: 0.18, high: 0.45 },
  revenueBasedFinancing: { label: "Revenue-Based Financing", low: 0.3, high: 0.7 },
};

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
        Estimate the payback, cost, monthly payment, and effective APR from the numbers in an offer.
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
                  {product}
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
            <Result label="Monthly payment" value={currency.format(result.monthlyPayment)} />
            <Result label="Effective APR" value={formatApr(result.effectiveApr)} emphasis />
          </dl>

          <h3 className="mt-8 font-serif text-xl font-semibold text-navy-900 dark:text-sand-50">Comparison</h3>
          <div className="mt-3 divide-y divide-sand-200 border-y border-sand-200 dark:divide-navy-700 dark:border-navy-700">
            {Object.values(comparisonAprRanges).map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-4 py-3">
                <span className="text-sm font-semibold text-navy-900 dark:text-sand-50">{row.label}</span>
                <span className="text-sm font-semibold text-ink dark:text-sand-100">
                  {formatApr(row.low)} – {formatApr(row.high)}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-mute dark:text-sand-300">
            This is an estimate, not a commitment, and not financial advice.
          </p>
        </div>
      ) : null}

      <div className="mt-8">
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
          Get My Real Options
        </button>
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

function Result({ label, value, emphasis = false }: { label: string; value: string; emphasis?: boolean }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wide text-mute dark:text-sand-300">{label}</dt>
      <dd className={`mt-1 font-semibold text-navy-900 dark:text-white ${emphasis ? "font-serif text-4xl" : "font-serif text-3xl"}`}>{value}</dd>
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
