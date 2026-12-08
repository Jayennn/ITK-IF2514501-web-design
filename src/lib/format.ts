const DATE_FORMATTER = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
  // ISO strings are treated as UTC so the rendered day never shifts by timezone.
  timeZone: "UTC",
});

const IDR_FORMATTER = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

/** `2026-09-12` → `12 September 2026`. */
export function formatDate(isoDate: string) {
  return DATE_FORMATTER.format(new Date(`${isoDate}T00:00:00Z`));
}

/** `85000` → `Rp 85.000`. */
export function formatIdr(value: number) {
  return IDR_FORMATTER.format(value);
}
