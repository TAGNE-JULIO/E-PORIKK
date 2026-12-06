export function normalizePhoneCm(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("237")) return digits;
  if (digits.length === 9) return `237${digits}`;
  return digits;
}
