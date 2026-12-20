import assert from "node:assert";

const BASE = process.env.BASE || "http://localhost:5000/api";
const PASSWORD = process.env.ADMIN_PASSWORD;
if (!PASSWORD || PASSWORD.length < 12) throw new Error("Set ADMIN_PASSWORD to the server admin password (12+ characters)");

const req = async (method, url, body, admin = true) => {
  const r = await fetch(BASE + url, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(admin ? { "x-admin-password": PASSWORD } : {})
    },
    body: body && JSON.stringify(body)
  });
  return { status: r.status, data: await r.json() };
};

const made = await req("POST", "/menu", { name: "Test Item", price: 99, category: "Drinks" });
assert.strictEqual(made.status, 201, "POST should return 201");
const id = made.data._id;
assert.ok(id, "created doc should have an _id");

const all = await req("GET", "/menu");
assert.ok(all.data.some(i => i._id === id), "GET should include the new item");

const upd = await req("PUT", "/menu/" + id, { price: 149 });
assert.strictEqual(upd.data.price, 149, "PUT should change the price");

const bad = await req("POST", "/menu", { name: "Bad", price: 10, category: "Sushi" });
assert.strictEqual(bad.status, 400, "invalid category should be rejected");

await req("DELETE", "/menu/" + id);
const after = await req("GET", "/menu");
assert.ok(!after.data.some(i => i._id === id), "deleted item should be gone");

const order = await req("POST", "/orders", {
  items: [{ name: "Whey Isolate 1kg", price: 3499, qty: 1 }],
  customer: { name: "Test User", mobile: "9876543210", service: "Gym Pickup" },
  subtotal: 3499, tax: 175, grand: 3674, paymentMethod: "UPI"
});
assert.strictEqual(order.status, 201, "order should be saved");
assert.ok(order.data.createdAt, "order should be timestamped");
const review = await req("POST", "/reviews", {
  orderId: order.data._id, rating: 5, comment: "Test review", customerName: "Test User"
});
assert.strictEqual(review.status, 201, "review should be saved");

await req("DELETE", "/orders/" + order.data._id);

const badOrder = await req("POST", "/orders", {
  items: [], customer: { name: "X", mobile: "12345", service: "Gym Pickup" }, grand: 10
});
assert.strictEqual(badOrder.status, 400, "5-digit mobile should be rejected");

const res = await req("POST", "/reservations", {
  optionId: "strength", optionName: "Strength Floor",
  name: "Test User", mobile: "9876543210", date: new Date(Date.now() + 86400000).toISOString().slice(0, 10), time: "19:00", guests: 2
});
assert.strictEqual(res.data.status, "Confirmed", "new booking should be Confirmed");
const cancelled = await fetch(BASE + "/reservations/" + res.data._id, { method: "PUT", headers: { "Content-Type": "application/json", "x-booking-token": res.data.bookingToken }, body: JSON.stringify({ status: "Cancelled" }) }).then(async r => ({ status: r.status, data: await r.json() }));
assert.strictEqual(cancelled.data.status, "Cancelled", "cancel should update the status");
await fetch(BASE + "/reservations/" + res.data._id, { method: "DELETE", headers: { "x-booking-token": res.data.bookingToken } });

const guest = (m, u, b) => req(m, u, b, false);
assert.strictEqual((await guest("GET", "/orders")).status, 401, "guest must not read orders");
assert.strictEqual((await guest("GET", "/reservations")).status, 401, "guest must not read every booking");
assert.strictEqual((await guest("POST", "/menu", { name: "Hack", price: 1, category: "Drinks" })).status, 401, "guest must not add menu items");
assert.strictEqual((await guest("GET", "/menu")).status, 200, "guest must still see the shop");
assert.strictEqual((await guest("GET", "/reviews")).status, 200, "reviews are public");
assert.strictEqual((await req("GET", "/orders", null, true)).status, 200, "admin password should unlock orders");

const mine = await guest("GET", "/reservations?mobile=9876500000");
assert.strictEqual(mine.status, 200, "guest may read own bookings by mobile");
assert.ok(mine.data.every(r => r.mobile === "9876500000"), "lookup must only return that mobile's bookings");

process.stdout.write("OK - shop CRUD, order save, review, validation, booking/cancel and admin access control all passed\n");
