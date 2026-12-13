"use client";

import { useState } from "react";
import {
  businessTypeOptions,
  calculatorSchema,
  cashFlowGapOptions,
  estimatedGapAmountOptions,
  timeInBusinessOptions,
  type CalculatorInput,
} from "@/lib/calculator-schema";

const phoneDisplay = "(216) 450-2766";
const phoneHref = "tel:2164502766";

const empty: CalculatorInput = {
  businessType: "",
  timeInBusiness: "",
  cashFlowGap: "",
  estimatedGapAmount: "",
  license: "",
  name: "",
  businessName: "",
  phone: "",
  email: "",
};

export function CashFlowEstimator() {
  const [values, setValues] = useState<CalculatorInput>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedAmount, setSubmittedAmount] = useState("");

  const update = (key: keyof CalculatorInput, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const parsed = calculatorSchema.safeParse(values);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "");
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      setFormError("Check the highlighted fields.");
      return;
    }

    setSubmitting(true);
    setFormError("");
    try {
      const response = await fetch("/api/submit-calculator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const payload = (await response.json()) as { ok?: boolean; message?: string; fieldErrors?: Record<string, string> };
      if (!response.ok || !payload.ok) {
        setErrors(payload.fieldErrors ?? {});
        setFormError(payload.message || "We couldn't save that estimate. Try again in a moment.");
        return;
      }
      setSubmittedAmount(parsed.data.estimatedGapAmount);
    } catch {
      setFormError("We couldn't save that estimate. Try again in a moment.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedAmount) {
    return (
      <div className="rounded-xl border border-sand-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-600">Estimate received</p>
        <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy-900">We’ll review what fits</h2>
        <p className="mt-4 text-base leading-relaxed text-mute">
          Based on what you shared, many owners in this situation look at options in the {submittedAmount} range. We’ll
          review and reach out shortly with what fits.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href="/apply" className="btn-primary">
            Start the application
          </a>
          <a
            href={phoneHref}
            className="inline-flex items-center justify-center rounded-md border border-sand-300 px-5 py-3 text-base font-semibold text-navy-900 hover:border-navy-900"
          >
            Call {phoneDisplay}
          </a>
        </div>
        <p className="mt-5 text-sm leading-relaxed text-mute">
          Financing is subject to funder or lender approval. Didact Capital is a matching service, not a lender.
        </p>
      </div>
    );
  }

  return (
    <form className="rounded-xl border border-sand-200 bg-white p-6 shadow-sm sm:p-8" onSubmit={onSubmit} noValidate>
      <div className="grid gap-4">
        <Select
          id="businessType"
          label="Business type"
          value={values.businessType}
          error={errors.businessType}
          options={businessTypeOptions}
          onChange={(value) => update("businessType", value)}
        />
        <Select
          id="timeInBusiness"
          label="Time in business"
          value={values.timeInBusiness}
          error={errors.timeInBusiness}
          options={timeInBusinessOptions}
          onChange={(value) => update("timeInBusiness", value)}
        />
        <Select
          id="cashFlowGap"
          label="Biggest cash flow gap"
          value={values.cashFlowGap}
          error={errors.cashFlowGap}
          options={cashFlowGapOptions}
          onChange={(value) => update("cashFlowGap", value)}
        />
        <Select
          id="estimatedGapAmount"
          label="Estimated amount needed"
          value={values.estimatedGapAmount}
          error={errors.estimatedGapAmount}
          options={estimatedGapAmountOptions}
          onChange={(value) => update("estimatedGapAmount", value)}
        />
        <Field id="license" label="MC/DOT or contractor license" error={errors.license} hint="Optional.">
          <input
            id="license"
            className={inputClass(errors.license)}
            value={values.license}
            onChange={(event) => update("license", event.target.value)}
            autoComplete="off"
          />
        </Field>
        <Field id="name" label="Name" error={errors.name}>
          <input
            id="name"
            className={inputClass(errors.name)}
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            autoComplete="name"
            required
          />
        </Field>
        <Field id="businessName" label="Business name" error={errors.businessName}>
          <input
            id="businessName"
            className={inputClass(errors.businessName)}
            value={values.businessName}
            onChange={(event) => update("businessName", event.target.value)}
            autoComplete="organization"
            required
          />
        </Field>
        <Field id="phone" label="Phone" error={errors.phone}>
          <input
            id="phone"
            type="tel"
            className={inputClass(errors.phone)}
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            autoComplete="tel"
            required
          />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <input
            id="email"
            type="email"
            className={inputClass(errors.email)}
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            autoComplete="email"
            required
          />
        </Field>
      </div>
      {formError ? (
        <p className="mt-4 text-sm text-red-700" role="alert">
          {formError}
        </p>
      ) : null}
      <button type="submit" className="btn-navy mt-5" disabled={submitting}>
        {submitting ? "Sending…" : "See the range"}
      </button>
      <p className="mt-3 text-sm leading-relaxed text-mute">
        We’ll review this and follow up. Didact Capital is a matching service, not a lender.
      </p>
    </form>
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
      <label htmlFor={id} className="block text-sm font-semibold text-navy-900">
        {label}
      </label>
      {children}
      {hint ? <p className="mt-1.5 text-sm text-mute">{hint}</p> : null}
      {error ? <p className="mt-1.5 text-sm text-red-700">{error}</p> : null}
    </div>
  );
}

function Select({
  id,
  label,
  value,
  error,
  options,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  options: readonly string[];
  onChange: (value: string) => void;
}) {
  return (
    <Field id={id} label={label} error={error}>
      <select id={id} className={inputClass(error)} value={value} onChange={(event) => onChange(event.target.value)} required>
        <option value="">Select</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </Field>
  );
}

function inputClass(invalid?: string) {
  return `field-input ${invalid ? "field-input-error" : ""}`;
}
