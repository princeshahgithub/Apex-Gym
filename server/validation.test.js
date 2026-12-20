const test = require("node:test");
const assert = require("node:assert");
const { validateMenu, validateOrderInput, priceOrder, validateReservation, validateReview } = require("./validation");

test("menu validation rejects unsafe image and bad price", () => {
  assert.throws(() => validateMenu({ name: "X", price: 10, category: "Drinks", img: "javascript:alert(1)" }));
  assert.throws(() => validateMenu({ name: "X", price: 10.999, category: "Drinks" }));
  assert.strictEqual(validateMenu({ name: " Shake ", price: 199, category: "Drinks" }).name, "Shake");
});

test("order pricing ignores client totals", () => {
  const input = validateOrderInput({ items: [{ name: "Whey", qty: 2 }], customer: { name: "A", mobile: "9876543210", service: "Gym Pickup" }, paymentMethod: "UPI", grand: 1 });
  const priced = priceOrder(input, [{ _id: "1", name: "Whey", price: 1000 }]);
  assert.deepStrictEqual([priced.subtotal, priced.tax, priced.grand, priced.paymentStatus], [2000, 100, 2100, "Unverified"]);
});

test("reservation whitelist and date window", () => {
  const now = new Date("2026-12-20T00:00:00Z");
  const ok = validateReservation({ optionId: "hiit", optionName: "Forged", name: "A", mobile: "9876543210", date: "2026-12-21", time: "19:00", guests: 2 }, now);
  assert.strictEqual(ok.optionName, "HIIT Studio");
  assert.throws(() => validateReservation({ optionId: "hiit", name: "A", mobile: "9876543210", date: "2026-12-19", time: "19:00", guests: 2 }, now));
});

test("review bounds", () => {
  assert.strictEqual(validateReview({ rating: 5, comment: "Great", customerName: "A" }).rating, 5);
  assert.throws(() => validateReview({ rating: 4.5 }));
  assert.throws(() => validateReview({ rating: 5, comment: "x".repeat(501) }));
});
