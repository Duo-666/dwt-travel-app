// Helpers that turn stored values into friendly text for the screen.

// Reads a 'YYYY-MM-DD' string as a date in the user's own time zone.
// (new Date('2026-10-12') would read it as UTC midnight, which can show
// the previous day in time zones west of London.)
function parseDate(value) {
  if (!value) return null;
  const [y, m, d] = value.split('-').map(Number);
  return new Date(y, m - 1, d);
}

const dayMonthYear = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const dayMonth = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' });
const dayOnly = new Intl.DateTimeFormat('en-GB', { day: 'numeric' });

// '2026-10-12' -> '12 Oct 2026'
export function formatDate(value) {
  const date = parseDate(value);
  return date ? dayMonthYear.format(date) : '';
}

// Shows a date range as short as possible:
//   same month -> '12 – 18 Oct 2026'
//   same year  -> '28 Sept – 3 Oct 2026'
//   otherwise  -> '30 Dec 2026 – 2 Jan 2027'
//   no end     -> '12 Oct 2026'
export function formatDateRange(start, end) {
  const from = parseDate(start);
  const to = parseDate(end);
  if (!from) return '';
  if (!to || end === start) return dayMonthYear.format(from);

  if (from.getFullYear() === to.getFullYear()) {
    const first = from.getMonth() === to.getMonth() ? dayOnly.format(from) : dayMonth.format(from);
    return `${first} – ${dayMonthYear.format(to)}`;
  }
  return `${dayMonthYear.format(from)} – ${dayMonthYear.format(to)}`;
}

// '2026-10-13' -> '13 Oct'
export function formatShortDate(value) {
  const date = parseDate(value);
  return date ? dayMonth.format(date) : '';
}

// Which day of the journey a date falls on: start date -> 1, the next day -> 2 ...
// Returns null for a date before the journey, so "Day -3" is never shown.
export function dayOfTrip(tripStart, date) {
  const from = parseDate(tripStart);
  const to = parseDate(date);
  if (!from || !to) return null;
  // Math.round absorbs the extra/missing hour on daylight-saving days
  const day = Math.round((to - from) / 86400000) + 1;
  return day >= 1 ? day : null;
}

// '2026-10-13' -> 'Day 2 · 13 Oct', or only '13 Oct' if the date is before the journey
export function formatTripDay(tripStart, date) {
  const day = dayOfTrip(tripStart, date);
  return day === null ? formatShortDate(date) : `Day ${day} · ${formatShortDate(date)}`;
}

// Today's date as 'YYYY-MM-DD' in the user's time zone (used as a form default)
export function todayISO() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}
