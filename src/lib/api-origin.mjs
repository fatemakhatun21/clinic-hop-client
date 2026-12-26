export function checkedOrigin(value, production = process.env.NODE_ENV === "production") {
  const url = typeof value === "string" && new URL(value);
  if (!url || value.replace(/\/$/, "") !== url.origin || !["https:", "http:"].includes(url.protocol)) {
    throw new Error("Expected an absolute HTTP(S) origin without a path, credentials or query.");
  }
  const host = url.hostname.replace(/\.$/, "");
  const local = host === "localhost" || host.endsWith(".localhost") ||
    /^127\./.test(host) || host === "0.0.0.0" || host.startsWith("[");
  if (production && (local || url.protocol !== "https:" || !host.includes("."))) {
    throw new Error("Production requires a public HTTPS origin.");
  }
  return url.origin;
}

export const apiOrigin = checkedOrigin(process.env.NEXT_PUBLIC_API_BASE_URL ||
  (process.env.NODE_ENV === "production" ? undefined : "http://localhost:5000"));
