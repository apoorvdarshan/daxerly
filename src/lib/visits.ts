/**
 * Public visitor count from visits.apoorvdarshan.com. Counts this browser at most once a day, and only on the
 * deployed site (never in local development).
 */
const VISITS_URL = "https://visits.apoorvdarshan.com/v1/daxerly";
const VISIT_KEY = "visit-day";

export function loadVisits(onCount: (visits: number) => void): void {
  try {
    if (location.protocol !== "https:" || /^(localhost|127\.|\[::1\])/.test(location.hostname)) return;
  } catch {
    return;
  }

  const today = new Date().toISOString().slice(0, 10);
  let counted = false;
  try {
    counted = localStorage.getItem(VISIT_KEY) === today;
  } catch {
    // Storage blocked: only read the count, so a browser that can't remember its visit can't inflate it.
    counted = true;
  }

  fetch(VISITS_URL, { method: counted ? "GET" : "POST", headers: { accept: "application/json" } })
    .then((res) => (res.ok ? res.json() : null))
    .then((data: { visits?: unknown } | null) => {
      const visits = data?.visits;
      if (typeof visits !== "number" || !Number.isFinite(visits) || visits <= 0) return;
      try {
        localStorage.setItem(VISIT_KEY, today);
      } catch {
        // ignore: the count still shows, this browser just isn't remembered
      }
      onCount(visits);
    })
    .catch(() => undefined);
}

export function formatVisits(n: number): string {
  return new Intl.NumberFormat("en-US").format(n) + (n === 1 ? " visitor" : " visitors");
}