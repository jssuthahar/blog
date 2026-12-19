import { g as getCollection } from './_astro_content_DBXB17aM.mjs';

const EVENT_FORMAT_LABELS = {
  workshop: "Workshop",
  webinar: "Webinar",
  meetup: "Meetup",
  conference: "Conference",
  launch: "Launch",
  community: "Community"
};
const RESERVED = /* @__PURE__ */ new Set(["readme"]);
async function loadEvents() {
  return (await getCollection("events")).filter(
    (e) => !RESERVED.has(e.id.toLowerCase()) && !e.data.draft
  );
}
function eventUrl(event) {
  return `/events/${event.id}/`;
}
function endOf(event) {
  return event.data.endDate ?? event.data.startDate;
}
async function getUpcomingEvents() {
  const today = /* @__PURE__ */ new Date();
  today.setHours(0, 0, 0, 0);
  return (await loadEvents()).filter((e) => endOf(e) >= today).sort((a, b) => a.data.startDate.getTime() - b.data.startDate.getTime());
}
async function getPastEvents() {
  const today = /* @__PURE__ */ new Date();
  today.setHours(0, 0, 0, 0);
  return (await loadEvents()).filter((e) => endOf(e) < today).sort((a, b) => b.data.startDate.getTime() - a.data.startDate.getTime());
}
async function getAllEvents() {
  return loadEvents();
}
function isPast(event) {
  const today = /* @__PURE__ */ new Date();
  today.setHours(0, 0, 0, 0);
  return endOf(event) < today;
}
function formatEventDate(event) {
  const { startDate, endDate } = event.data;
  const opts = { day: "numeric", month: "short", year: "numeric" };
  if (!endDate || sameDay(startDate, endDate)) {
    return startDate.toLocaleDateString("en-GB", opts);
  }
  const sameMonth = startDate.getMonth() === endDate.getMonth() && startDate.getFullYear() === endDate.getFullYear();
  return sameMonth ? `${startDate.getDate()}–${endDate.toLocaleDateString("en-GB", opts)}` : `${startDate.toLocaleDateString("en-GB", { day: "numeric", month: "short" })} – ${endDate.toLocaleDateString("en-GB", opts)}`;
}
function formatEventTime(event) {
  const { startDate, endDate, timezone } = event.data;
  if (!hasTime(startDate)) return "";
  const t = (d) => d.toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit" });
  const span = endDate && sameDay(startDate, endDate) ? `${t(startDate)}–${t(endDate)}` : t(startDate);
  return timezone ? `${span} ${timezone}` : span;
}
function dateBadge(event) {
  const d = event.data.startDate;
  return {
    day: String(d.getDate()).padStart(2, "0"),
    month: d.toLocaleDateString("en-GB", { month: "short" }).toUpperCase(),
    year: d.getFullYear()
  };
}
function sameDay(a, b) {
  return a.toDateString() === b.toDateString();
}
function hasTime(d) {
  return d.getHours() !== 0 || d.getMinutes() !== 0 || d.getSeconds() !== 0;
}
function eventSchema(events, siteUrl, personId) {
  return events.map((event) => ({
    "@type": "Event",
    name: event.data.title,
    description: event.data.description,
    startDate: event.data.startDate.toISOString(),
    ...event.data.endDate && { endDate: event.data.endDate.toISOString() },
    eventAttendanceMode: event.data.online ? "https://schema.org/OnlineEventAttendanceMode" : "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    url: `${siteUrl}${eventUrl(event)}`,
    location: event.data.online ? { "@type": "VirtualLocation", url: event.data.joinUrl ?? `${siteUrl}${eventUrl(event)}` } : {
      "@type": "Place",
      name: event.data.venue ?? event.data.location,
      address: event.data.location
    },
    organizer: event.data.host ? { "@type": "Organization", name: event.data.host } : { "@id": personId },
    ...event.data.price === "Free" && {
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: `${siteUrl}${eventUrl(event)}`
      }
    }
  }));
}

export { EVENT_FORMAT_LABELS as E, getPastEvents as a, getAllEvents as b, formatEventTime as c, eventSchema as d, eventUrl as e, formatEventDate as f, getUpcomingEvents as g, dateBadge as h, isPast as i };
