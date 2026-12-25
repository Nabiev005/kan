/** "+996 700 123 456" → "+996700123456". Туура эмес болсо null. */
export function normalizePhone(input: string): string | null {
  const digits = input.replace(/\D/g, "");
  return /^996\d{9}$/.test(digits) ? `+${digits}` : null;
}

export const PHONE_ERROR = "Номерди толук жазыңыз: +996 жана 9 сан, мисалы +996 700 123 456";

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function waHref(phone: string, text?: string): string {
  const base = `https://wa.me/${phone.replace(/\D/g, "")}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
