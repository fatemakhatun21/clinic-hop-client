import assert from "node:assert/strict";
import test from "node:test";
import { profileImage } from "./src/lib/profile-image.mjs";
import { checkedOrigin } from "./src/lib/api-origin.mjs";
import config from "./next.config.mjs";

test("profile photo rendering allows approved HTTPS hosts and local defaults", () => {
  for (const image of ["https://i.ibb.co/test/photo.webp", "https://lh3.googleusercontent.com/a/test"]) {
    assert.equal(profileImage(image), image);
  }
  for (const image of [null, "/brand/avatar.svg", "http://i.ibb.co/test", "https://example.org/a",
    "https://guest@i.ibb.co/photo", "https://i.ibb.co.example.org/test"]) {
    assert.equal(profileImage(image), "/brand/avatar.svg");
  }
});

test("production API origin and browser header policy", async () => {
  for (const value of [undefined, "https://localhost", "http://api.example.org", "https://example.org/path"]) {
    assert.throws(() => checkedOrigin(value, true));
  }
  const [rule] = await config.headers();
  const headers = Object.fromEntries(rule.headers.map(({ key, value }) => [key, value]));
  assert.equal(headers["Referrer-Policy"], "no-referrer");
  assert.match(headers["Content-Security-Policy"], /frame-ancestors 'none'/);
});
