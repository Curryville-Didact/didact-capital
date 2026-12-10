"use client";

import { useMemo, useState } from "react";

const lifts = [0.1, 0.2, 0.3] as const;

export function RateLiftCalculator() {
  const [rate, setRate] = useState("");
  const [miles, setMiles] = useState("");
  const [cost, setCost] = useState("");

  const result = useMemo(() => calculate(rate, miles, cost), [rate, miles, cost]);

  return (
    <div className="rounded-xl border border-sand-200 bg-white p-6 shadow-sm">
      <h2 className="font-serif text-2xl font-semibold tracking-tight text-navy-900">Rate-lift illustration</h2>
      <p className="mt-2 text-sm leading-relaxed text-mute">
        Enter your own figures. Nothing here is saved or sent. The math is weekly miles times the rate, then the same
        miles times the rate after a 10, 20, or 30 percent increase, minus cost per mile.
      </p>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <label className="block text-sm font-semibold text-navy-900" htmlFor="freight-rate">
          Current average freight rate ($ per mile)
          <input
            id="freight-rate"
            className="field-input"
            inputMode="decimal"
            value={rate}
            onChange={(event) => setRate(event.target.value)}
          />
        </label>
        <label className="block text-sm font-semibold text-navy-900" htmlFor="weekly-miles">
          Weekly miles
          <input
            id="weekly-miles"
            className="field-input"
            inputMode="decimal"
            value={miles}
            onChange={(event) => setMiles(event.target.value)}
          />
        </label>
        <label className="block text-sm font-semibold text-navy-900" htmlFor="cost-per-mile">
          Estimated cost per mile
          <input
            id="cost-per-mile"
            className="field-input"
            inputMode="decimal"
            value={cost}
            onChange={(event) => setCost(event.target.value)}
          />
        </label>
      </div>
      {result.kind === "invalid" ? <p className="mt-4 text-sm text-red-700">Enter zero or a positive number in each field.</p> : null}
      <dl className="mt-6 grid gap-4 sm:grid-cols-2">
        <Result label="Current weekly revenue" formula="Rate × weekly miles" value={result.kind === "ready" ? money(result.revenue) : "—"} />
        <Result label="Current weekly margin" formula="(Rate − cost per mile) × weekly miles" value={result.kind === "ready" ? money(result.margin) : "—"} />
        {lifts.map((lift) => (
          <Result
            key={lift}
            label={`Projected weekly margin at +${lift * 100}%`}
            formula={`(Rate × ${onePlus(lift)} − cost per mile) × weekly miles`}
            value={result.kind === "ready" ? money(result.margins[lift]) : "—"}
          />
        ))}
        <Result
          label="Extra monthly margin at +20%"
          formula="Extra weekly margin at +20% × 52 ÷ 12"
          value={result.kind === "ready" ? money(result.extraMonthlyAt20) : "—"}
          note="A rough illustration of what that extra margin could be set against a truck or trailer payment or a working-capital draw. It is not a payment quote."
        />
      </dl>
      <p className="mt-6 text-sm leading-relaxed text-mute">
        These are illustrations only.{" "}
        <a href="/apply" className="font-semibold text-navy-900 underline decoration-gold-600/60 underline-offset-4 hover:text-gold-700">
          See what financing options fit your numbers.
        </a>
      </p>
    </div>
  );
}

function Result({ label, formula, value, note }: { label: string; formula: string; value: string; note?: string }) {
  return (
    <div className="rounded-md border border-sand-200 bg-sand-50 px-4 py-3">
      <dt className="text-sm font-semibold text-navy-900">{label}</dt>
      <dd className="mt-1 font-serif text-2xl font-semibold text-navy-900">{value}</dd>
      <p className="mt-1 text-xs leading-relaxed text-mute">{formula}</p>
      {note ? <p className="mt-2 text-xs leading-relaxed text-mute">{note}</p> : null}
    </div>
  );
}

function calculate(rateText: string, milesText: string, costText: string) {
  if (!rateText.trim() && !milesText.trim() && !costText.trim()) return { kind: "empty" as const };
  const rate = parseAmount(rateText);
  const miles = parseAmount(milesText);
  const cost = parseAmount(costText);
  if (rate === null || miles === null || cost === null) return { kind: "invalid" as const };

  const revenue = rate * miles;
  const margin = (rate - cost) * miles;
  const margins = {
    0.1: (rate * 1.1 - cost) * miles,
    0.2: (rate * 1.2 - cost) * miles,
    0.3: (rate * 1.3 - cost) * miles,
  };
  const extraMonthlyAt20 = (margins[0.2] - margin) * (52 / 12);
  return { kind: "ready" as const, revenue, margin, margins, extraMonthlyAt20 };
}

function parseAmount(value: string) {
  const amount = Number(value.replace(/[$,\s]/g, ""));
  if (!Number.isFinite(amount) || amount < 0) return null;
  return amount;
}

function money(value: number) {
  return value.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

function onePlus(lift: number) {
  return (1 + lift).toFixed(2);
}
