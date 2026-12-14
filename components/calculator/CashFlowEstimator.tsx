"use client";

import { useMemo, useState } from "react";
import {
  businessTypeOptions,
  calculatorSchema,
  cashFlowGapOptions,
  daysToGetPaidOptions,
  estimateGap,
  formatDollars,
  parseMoney,
  timeInBusinessOptions,
  type CalculatorInput,
} from "@/lib/calculator-schema";

const phoneDisplay = "(216) 450-2766";
const phoneHref = "tel:2164502766";

const empty: CalculatorInput = {
  businessType: "",
  monthlyDeposits: "",
  daysToGetPaid: "",
  monthlyCosts: "",
  coveredAmount: "",
  timeInBusiness: "",
  cashFlowGap: "",
  license: "",
  name: "",
  businessName: "",
  phone: "",
  email: "",
};

const dayLabels: Record<(typeof daysToGetPaidOptions)[number], string> = {
  "15": "15 days",
  "30": "30 days",
  "45": "45 days",
  "60+": "60+ days",
};

export function CashFlowEstimator() {
  const [values, setValues] = useState<CalculatorInput>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedRange, setSubmittedRange] = useState("");

  const gap = useMemo(() => {
    const monthlyDeposits = parseMoney(values.monthlyDeposits);
    const monthlyCosts = parseMoney(values.monthlyCosts);
    const coveredAmount = values.coveredAmount.trim() ? parseMoney(values.coveredAmount) : 0;
    if (!values.businessType || monthlyDeposits == null || monthlyCosts == null || coveredAmount == null || !values.daysToGetPaid) {
      return null;
    }
    return estimateGap({ monthlyCosts, daysToGetPaid: values.daysToGetPaid, coveredAmount });
  }, [values.businessType, values.monthlyDeposits, values.monthlyCosts, values.coveredAmount, values.daysToGetPaid]);

  const rangeLabel = gap ? `${formatDollars(gap.low)} – ${formatDollars(gap.high)}` : "";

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
      setSubmittedRange(rangeLabel);
    } catch {
      setFormError("We couldn't save that estimate. Try again in a moment.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRange) {
    return (
      <div className="rounded-xl border border-sand-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-600">Estimate received</p>
        <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy-900">We’ll review what fits</h2>
        <p className="mt-4 text-base leading-relaxed text-mute">
          Based on what you entered, your estimated cash-flow gap is roughly {submittedRange}. We’ll review and reach
          out shortly with what fits.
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
          This is an estimate, not a guarantee or an offer. Financing is subject to funder or lender approval. Didact
          Capital is a matching service, not a lender.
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
        <Field
          id="monthlyDeposits"
          label="Typical monthly revenue or average monthly deposits"
          error={errors.monthlyDeposits}
        >
          <input
            id="monthlyDeposits"
            inputMode="decimal"
            className={inputClass(errors.monthlyDeposits)}
            value={values.monthlyDeposits}
            onChange={(event) => update("monthlyDeposits", event.target.value)}
            autoComplete="off"
          />
        </Field>
        <Field id="daysToGetPaid" label="Average days to get paid" error={errors.daysToGetPaid}>
          <select
            id="daysToGetPaid"
            className={inputClass(errors.daysToGetPaid)}
            value={values.daysToGetPaid}
            onChange={(event) => update("daysToGetPaid", event.target.value)}
          >
            <option value="">Select</option>
            {daysToGetPaidOptions.map((option) => (
              <option key={option} value={option}>
                {dayLabels[option]}
              </option>
            ))}
          </select>
        </Field>
        <Field
          id="monthlyCosts"
          label="Monthly costs due before you get paid"
          error={errors.monthlyCosts}
          hint="Fuel, materials, payroll, repairs, and similar costs."
        >
          <input
            id="monthlyCosts"
            inputMode="decimal"
            className={inputClass(errors.monthlyCosts)}
            value={values.monthlyCosts}
            onChange={(event) => update("monthlyCosts", event.target.value)}
            autoComplete="off"
          />
        </Field>
        <Field
          id="coveredAmount"
          label="Amount of those costs already covered by cash or credit"
          error={errors.coveredAmount}
          hint="Optional."
        >
          <input
            id="coveredAmount"
            inputMode="decimal"
            className={inputClass(errors.coveredAmount)}
            value={values.coveredAmount}
            onChange={(event) => update("coveredAmount", event.target.value)}
            autoComplete="off"
          />
        </Field>
      </div>

      {gap ? (
        <>
          <div className="mt-6 rounded-lg border border-sand-200 bg-sand-50 p-5" role="status">
            <p className="font-serif text-2xl font-semibold leading-snug text-navy-900">
              {gap.midpoint === 0
                ? "Based on what you entered, cash or credit you already have covers those costs. The estimated gap is roughly $0."
                : `Based on what you entered, your estimated cash-flow gap is roughly ${rangeLabel}.`}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-mute">
              Estimated gap = monthly costs due early × (days to get paid ÷ 30)
              {values.coveredAmount.trim() ? ", minus cash or credit already covering those costs" : ""}. The range is
              20% on either side.
              {values.daysToGetPaid === "60+" ? " 60+ days is calculated as 60 days." : ""} This is an estimate, not a
              guarantee or an offer.
            </p>
          </div>

          <div className="mt-8 grid gap-4">
            <h2 className="font-serif text-2xl font-semibold text-navy-900">Request a follow-up</h2>
            <p className="text-sm leading-relaxed text-mute">
              The estimate above is already on the page. These details are only if you want someone to review it.
            </p>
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
            <Field id="license" label="MC/DOT or contractor license" error={errors.license} hint="Optional.">
              <input
                id="license"
                className={inputClass(errors.license)}
                value={values.license}
                onChange={(event) => update("license", event.target.value)}
                autoComplete="off"
              />
            </Field>
            <Select
              id="cashFlowGap"
              label="Biggest cash flow gap"
              value={values.cashFlowGap}
              error={errors.cashFlowGap}
              options={cashFlowGapOptions}
              onChange={(value) => update("cashFlowGap", value)}
            />
            <Select
              id="timeInBusiness"
              label="Time in business"
              value={values.timeInBusiness}
              error={errors.timeInBusiness}
              options={timeInBusinessOptions}
              onChange={(value) => update("timeInBusiness", value)}
            />
          </div>
          {formError ? (
            <p className="mt-4 text-sm text-red-700" role="alert">
              {formError}
            </p>
          ) : null}
          <button type="submit" className="btn-navy mt-5" disabled={submitting}>
            {submitting ? "Sending…" : "Request a follow-up"}
          </button>
          <p className="mt-3 text-sm leading-relaxed text-mute">
            We’ll review this and follow up. Didact Capital is a matching service, not a lender.
          </p>
        </>
      ) : (
        <p className="mt-4 text-sm leading-relaxed text-mute">
          Enter the costs and days to get paid to see an estimated gap. Contact details come after that.
        </p>
      )}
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
