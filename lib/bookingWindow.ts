const DAY_MS = 24 * 60 * 60 * 1000;

// Last day that can be booked, as YYYY-MM-DD. Used by the date picker and the API.
// Bookings are open until 31 December of the current year. On 25 December, the
// whole following year opens too. Days change at midnight Swiss time, also on the
// server, which runs in UTC.
export function getLastBookableDay(now: Date = new Date()): string {
    // 25 December is 7 days before 1 January, so the year in 7 days is the open one.
    const inSevenDays = new Date(now.getTime() + 7 * DAY_MS);
    const year = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Zurich", year: "numeric" }).format(inSevenDays);
    return `${year}-12-31`;
}
