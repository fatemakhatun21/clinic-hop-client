export function modeLabel(mode) {
  if (mode === "in_person") return "In-person";
  if (mode === "online") return "Online";
  return "Mode unavailable";
}

export function slotStatus(slot, now = Date.now()) {
  const status = slot.status ?? "available";
  if (status !== "available") return status;
  return Date.parse(slot.startsAt) > now ? "available" : "expired";
}
