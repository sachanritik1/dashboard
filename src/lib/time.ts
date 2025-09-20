export function formatTimeAgo(timestamp: number): string {
  const rtf = new Intl.RelativeTimeFormat(undefined, { numeric: "auto" });

  const now = Date.now();
  const diff = timestamp - now;
  const abs = Math.abs(diff);

  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;
  const week = 7 * day;
  const month = 30 * day;
  const year = 365 * day;

  if (abs < minute) return "just now";
  if (abs < hour) return rtf.format(Math.round(diff / minute), "minutes");
  if (abs < day) return rtf.format(Math.round(diff / hour), "hours");
  if (abs < week) return rtf.format(Math.round(diff / day), "days");
  if (abs < month) return rtf.format(Math.round(diff / week), "weeks");
  if (abs < year) return rtf.format(Math.round(diff / month), "months");

  return rtf.format(Math.round(diff / year), "years");
}

export function formatShortDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
