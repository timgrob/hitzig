// 2027 was opened early, in December 2026. Has no effect from 1 January 2027 on.
const FIRST_YEAR = 2027;

// Last day that can be booked, as YYYY-MM-DD: 31 December of the current year.
// Used by the date picker and the API. The year changes at midnight Swiss time,
// also on the server, which runs in UTC.
export function getLastBookableDay(now: Date = new Date()): string {
    const currentYear = Number(
        new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Zurich", year: "numeric" }).format(now)
    );
    return `${Math.max(currentYear, FIRST_YEAR)}-12-31`;
}
