import { g as getCollection } from './_astro_content_DBXB17aM.mjs';

const FORMAT_LABELS = {
  conference: "Conference",
  webinar: "Webinar",
  session: "Session",
  meetup: "Meetup",
  podcast: "Podcast",
  community: "Community event"
};
async function loadEvents() {
  return (await getCollection("speaking")).filter((e) => e.id.toLowerCase() !== "readme");
}
async function getUpcomingEvents() {
  const today = /* @__PURE__ */ new Date();
  today.setHours(0, 0, 0, 0);
  return (await loadEvents()).filter((e) => (e.data.endDate ?? e.data.date) >= today).sort((a, b) => a.data.date.getTime() - b.data.date.getTime());
}
async function getPastEvents() {
  const today = /* @__PURE__ */ new Date();
  today.setHours(0, 0, 0, 0);
  return (await loadEvents()).filter((e) => (e.data.endDate ?? e.data.date) < today).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
function formatEventDate(event) {
  const { date, endDate } = event.data;
  const opts = { day: "numeric", month: "short", year: "numeric" };
  if (!endDate || endDate.getTime() === date.getTime()) {
    return date.toLocaleDateString("en-GB", opts);
  }
  const sameMonth = date.getMonth() === endDate.getMonth() && date.getFullYear() === endDate.getFullYear();
  return sameMonth ? `${date.getDate()}–${endDate.toLocaleDateString("en-GB", opts)}` : `${date.toLocaleDateString("en-GB", { day: "numeric", month: "short" })} – ${endDate.toLocaleDateString("en-GB", opts)}`;
}
function dateBadge(event) {
  return {
    day: String(event.data.date.getDate()).padStart(2, "0"),
    month: event.data.date.toLocaleDateString("en-GB", { month: "short" }).toUpperCase(),
    year: event.data.date.getFullYear()
  };
}
function eventSchema(events, siteUrl, personId) {
  return events.map((event) => ({
    "@type": "Event",
    name: event.data.talk ?? event.data.title,
    startDate: event.data.date.toISOString(),
    ...event.data.endDate && { endDate: event.data.endDate.toISOString() },
    eventAttendanceMode: event.data.online ? "https://schema.org/OnlineEventAttendanceMode" : "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: event.data.online ? { "@type": "VirtualLocation", url: event.data.url ?? siteUrl } : {
      "@type": "Place",
      name: event.data.venue ?? event.data.location,
      address: event.data.location
    },
    performer: { "@id": personId },
    organizer: event.data.venue ? { "@type": "Organization", name: event.data.venue } : void 0,
    ...event.data.url && { url: event.data.url }
  }));
}

export { FORMAT_LABELS as F, getPastEvents as a, dateBadge as d, eventSchema as e, formatEventDate as f, getUpcomingEvents as g };
