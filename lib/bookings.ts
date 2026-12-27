// The booking fields that may be sent to the browser. Never use
// `include: { user: true }` for that: it includes the password hash.
export const bookingSelect = {
  id: true,
  checkIn: true,
  checkOut: true,
  room: { select: { id: true, name: true, color: true } },
  user: { select: { firstName: true } },
} as const;
