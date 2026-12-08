export function maskSsn(value: string) {
  const last4 = value.replace(/\D/g, "").slice(-4);
  return last4.length === 4 ? `***-**-${last4}` : "***-**-****";
}
