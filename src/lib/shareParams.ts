/** Read/write calculator inputs in the URL query string. */

export function numFromSearch(sp: URLSearchParams, key: string, fallback: number) {
  const raw = sp.get(key);
  if (raw == null || raw === "") return fallback;
  const n = Number(raw);
  return Number.isFinite(n) ? n : fallback;
}

export function strFromSearch(sp: URLSearchParams, key: string, fallback: string) {
  const raw = sp.get(key);
  return raw == null || raw === "" ? fallback : raw;
}

export function writeSearch(params: Record<string, string | number | boolean | undefined | null>) {
  if (typeof window === "undefined") return;
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === null || v === false || v === "") continue;
    if (v === true) sp.set(k, "1");
    else sp.set(k, String(v));
  }
  const q = sp.toString();
  const next = `${window.location.pathname}${q ? `?${q}` : ""}${window.location.hash}`;
  window.history.replaceState(null, "", next);
}

export function shareUrlNow() {
  return typeof window !== "undefined" ? window.location.href : "";
}
