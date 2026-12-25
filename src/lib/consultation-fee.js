export const minFee = 10;
export const maxFee = 500000;
export const feeHint = "Enter BDT 10.00–500,000.00 with up to two decimal places.";

export function validFee(amount) {
  return Number.isSafeInteger(amount) && amount >= minFee * 100 && amount <= maxFee * 100;
}

export function parseFee(text) {
  if (!/^\d+(?:\.\d{1,2})?$/.test(text)) return null;
  const [whole, fraction = ""] = text.split(".");
  const amount = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
  return validFee(amount) ? amount : null;
}

export function stepFee(text, direction) {
  if (text === "") return String(minFee);
  const current = parseFee(text);
  if (current === null) return text;
  const next = current + direction * 100;
  return validFee(next) ? (next / 100).toFixed(2) : text;
}
