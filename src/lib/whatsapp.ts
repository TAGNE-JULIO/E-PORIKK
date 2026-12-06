export function whatsAppUrl(phone: string, message?: string) {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return "https://wa.me/";
  const query = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${query}`;
}
