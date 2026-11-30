export type BookingRequest = {
  service?: string;
  date?: string;
  time?: string;
  note?: string;
};

/**
 * Builds a tap-to-chat wa.me link with the booking details pre-filled.
 * Phone must be digits only, in international format (no "+", no spaces).
 */
export function whatsAppBookingLink(phoneDigits: string, request: BookingRequest = {}): string {
  const lines = ["Halo GGS Beauty Hairstudio, saya mau booking:"];

  if (request.service) lines.push(`Layanan: ${request.service}`);
  if (request.date) lines.push(`Tanggal: ${request.date}`);
  if (request.time) lines.push(`Jam: ${request.time}`);
  if (request.note) lines.push(`Catatan: ${request.note}`);
  lines.push("Terima kasih!");

  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export type DayHours = { open: string; close: string } | null;

/** Indexed by Date.getDay(): 0 = Sunday, 1 = Monday, ... */
export type OpeningHours = DayHours[];

function toMinutes(clock: string): number {
  const [hours, minutes] = clock.split(":").map(Number);
  return (hours ?? 0) * 60 + (minutes ?? 0);
}

export function isOpenNow(hours: OpeningHours, now: Date): boolean {
  const today = hours[now.getDay()];
  if (!today) return false;

  const minutes = now.getHours() * 60 + now.getMinutes();
  return minutes >= toMinutes(today.open) && minutes < toMinutes(today.close);
}

/** "10:00" -> "10.00", the Indonesian clock style shown on the site. */
export function formatClock(clock: string): string {
  return clock.replace(":", ".");
}

export function formatPrice(rupiah: number): string {
  return `Rp${rupiah.toLocaleString("id-ID")}`;
}
