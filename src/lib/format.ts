export function formatLongDate(value: string): string {
  return new Intl.DateTimeFormat("fi-FI", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}
