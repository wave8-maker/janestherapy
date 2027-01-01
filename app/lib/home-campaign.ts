// A seasonal message must not become next year's stale headline.
// Ends at midnight February 1 in the studio's Pacific time zone.
export function getHomeCampaign(now = new Date()) {
  const active = now >= new Date("2026-12-31T08:00:00Z") &&
    now < new Date("2027-02-01T08:00:00Z");
  return {
    active,
    year: active ? "2027" : null,
    banner: active ? "Welcome 2027 · Make space for yourself" : "Make space for yourself · San Jose & Bay Area",
    headline: active ? "A new year." : "A little pause.",
    description: active
      ? "Personalized massage with Jane Zhang, CMT. Begin the year with time for yourself."
      : "Personalized massage with Jane Zhang, CMT. Make time for rest, relaxation, and care.",
  };
}
