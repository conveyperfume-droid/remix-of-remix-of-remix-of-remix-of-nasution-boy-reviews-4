import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { isOpenNow, whatsAppBookingLink, type OpeningHours } from "@/lib/booking";
import { services, studio } from "@/data/studio";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});

describe("WhatsApp booking link", () => {
  it("opens wa.me with the chosen service and time pre-filled", () => {
    const link = whatsAppBookingLink(studio.whatsapp, {
      service: "Balayage & highlights",
      date: "2026-12-05",
      time: "14:00",
    });

    expect(link.startsWith(`https://wa.me/${studio.whatsapp}?text=`)).toBe(true);

    const text = decodeURIComponent(link.slice(`https://wa.me/${studio.whatsapp}?text=`.length));
    expect(text).toContain("Layanan: Balayage & highlights");
    expect(text).toContain("Tanggal: 2026-12-05");
    expect(text).toContain("Jam: 14:00");
  });

  it("keeps the phone digits-only so wa.me accepts it", () => {
    expect(studio.whatsapp).toMatch(/^\d+$/);
  });

  it("lists every service with a positive price and a duration", () => {
    expect(services.length).toBeGreaterThan(0);
    for (const service of services) {
      expect(service.price).toBeGreaterThan(0);
      expect(service.duration).toMatch(/^\d+ menit$/);
    }
  });
});

describe("Opening hours", () => {
  const hours: OpeningHours = [
    { open: "10:00", close: "20:00" }, // Sunday
    null, // Monday
    { open: "10:00", close: "20:00" }, // Tuesday
    { open: "10:00", close: "20:00" }, // Wednesday
    { open: "10:00", close: "20:00" }, // Thursday
    { open: "10:00", close: "20:00" }, // Friday
    { open: "10:00", close: "20:00" }, // Saturday
  ];

  it("is closed on Monday", () => {
    expect(isOpenNow(hours, new Date(2026, 11, 7, 12, 0))).toBe(false);
  });

  it("is open mid-day on Tuesday and shut after closing time", () => {
    expect(isOpenNow(hours, new Date(2026, 11, 8, 12, 0))).toBe(true);
    expect(isOpenNow(hours, new Date(2026, 11, 8, 20, 30))).toBe(false);
  });
});
