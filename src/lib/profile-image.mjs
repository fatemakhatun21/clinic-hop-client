export function profileImage(value) {
  const fallback = "/brand/avatar.svg";
  if (typeof value !== "string" || !/^https:\/\//i.test(value) || /\s/.test(value)) return fallback;
  try {
    const url = new URL(value);
    return !url.username && !url.password && /^(i\.ibb\.co|lh[0-9]+\.googleusercontent\.com)$/.test(url.host)
      ? url.href : fallback;
  } catch {
    return fallback;
  }
}
