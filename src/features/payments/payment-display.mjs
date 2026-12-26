export function paymentState(item) {
  if (item.reviewReason || (item.status === "paid" && item.provider && !item.verifiedAt)) return "review";
  return item.status;
}

export function amountLabel(item) {
  const money = new Intl.NumberFormat("en-US", {
    style: "currency", currency: item.currency, currencyDisplay: "code",
  });
  return money.format(item.amountMinor / 10 ** money.resolvedOptions().maximumFractionDigits);
}

const dhaka = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Dhaka", dateStyle: "medium", timeStyle: "short", hour12: true,
});
export function localTime(value) {
  return value ? dhaka.format(new Date(value)) + " · Dhaka" : "Not recorded";
}
