import assert from "node:assert/strict";
import test from "node:test";
import { parseFee, stepFee, validFee } from "./src/lib/consultation-fee.js";
import { reviewLabel } from "./src/lib/review-status.js";

test("BDT amounts preserve minor units and include both checkout boundaries", () => {
  for (const [text, amount] of [["10", 1000], ["10.01", 1001], ["123.4", 12340], ["500000.00", 50000000]]) {
    assert.equal(parseFee(text), amount);
    assert.ok(validFee(amount));
  }
  for (const text of ["9.99", "500000.01", "10.001", "1e2", "", "-12"]) assert.equal(parseFee(text), null);
});

test("fee buttons preserve decimals and cannot step outside the range", () => {
  assert.equal(stepFee("123.45", 1), "124.45");
  assert.equal(stepFee("123.45", -1), "122.45");
  assert.equal(stepFee("10.02", -1), "10.02");
  assert.equal(stepFee("499999.99", 1), "499999.99");
  assert.equal(stepFee("9.99", 1), "9.99");
});

test("review labels never infer a pending application from missing data", () => {
  assert.deepEqual(["not submitted", "pending", "approved", "rejected", undefined].map(reviewLabel),
    ["Not Submitted", "Pending", "Approved", "Rejected", "Status unavailable"]);
});
