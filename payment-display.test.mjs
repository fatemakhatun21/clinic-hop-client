import test from "node:test";
import assert from "node:assert/strict";
import { amountLabel, localTime, paymentState } from "./src/features/payments/payment-display.mjs";

test("receipt eligibility follows verified provider state and preserves legacy receipts", () => {
  const payment = { provider: "sslcommerz-sandbox", status: "paid" };
  assert.equal(paymentState(payment), "review");
  const verified = { ...payment, verifiedAt: "2026-12-25T20:30:00Z" };
  assert.equal(paymentState(verified), "paid");
  assert.equal(paymentState({ ...verified, reviewReason: "risk" }), "review");
  for (const status of ["pending", "refunded", "cancelled", "failed"]) {
    assert.equal(paymentState({ ...verified, status }), status);
  }
  assert.equal(paymentState({ status: "paid" }), "paid");
});

test("payment display handles Bangladesh midnight and currency minor units", () => {
  assert.match(localTime("2026-12-25T20:30:00Z"), /26 Dec 2026.*02:30.*Dhaka/);
  assert.match(amountLabel({ currency: "BDT", amountMinor: 145050 }), /BDT\s1,450\.50/);
});
