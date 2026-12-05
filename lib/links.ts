export function instagramHref(value: string): string {
  if (/^https?:\/\//i.test(value)) return value;
  return `https://instagram.com/${value.replace(/^@/, "")}`;
}

export function whatsappHref(value: string): string | null {
  const digits = value.replace(/\D/g, "");
  if (digits.length < 9) return null;

  const international = digits.startsWith("0")
    ? `62${digits.slice(1)}`
    : digits.startsWith("62")
      ? digits
      : `62${digits}`;

  return `https://wa.me/${international}`;
}
