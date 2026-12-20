const CATEGORIES = ["Protein", "Pre-Workout", "Apparel", "Accessories", "Drinks", "Recovery", "Equipment"];
const OPTIONS = { strength: "Strength Floor", hiit: "HIIT Studio", spin: "Spin Studio", pt: "Personal Training" };
const MOBILE = /^\d{10}$/;

function fail(message) {
  const error = new Error(message);
  error.status = 400;
  throw error;
}

function text(value, field, max, required = true) {
  if (typeof value !== "string") {
    if (required) fail(field + " is required");
    return "";
  }
  const clean = value.replace(/[\u0000-\u001f\u007f]/g, " ").trim().replace(/\s+/g, " ");
  if (required && !clean) fail(field + " is required");
  if (clean.length > max) fail(field + " is too long");
  return clean;
}

function validateMenu(body, partial = false) {
  if (!body || typeof body !== "object" || Array.isArray(body)) fail("Invalid shop item");
  const out = {};
  if (!partial || body.name !== undefined) out.name = text(body.name, "Name", 80);
  if (!partial || body.price !== undefined) {
    const price = Number(body.price);
    if (!Number.isFinite(price) || price <= 0 || price > 100000 || Math.round(price * 100) !== price * 100) fail("Price must be greater than 0 with at most two decimals");
    out.price = price;
  }
  if (!partial || body.category !== undefined) {
    if (!CATEGORIES.includes(body.category)) fail("Invalid category");
    out.category = body.category;
  }
  if (body.img !== undefined) {
    const img = text(body.img, "Image URL", 500, false);
    if (img && !/^https:\/\//i.test(img)) fail("Image URL must use https");
    out.img = img;
  } else if (!partial) out.img = "";
  return out;
}

function validateCustomer(customer) {
  if (!customer || typeof customer !== "object") fail("Customer details are required");
  const mobile = text(customer.mobile, "Mobile", 10);
  if (!MOBILE.test(mobile)) fail("Mobile must be 10 digits");
  if (!["Gym Pickup", "Home Delivery"].includes(customer.service)) fail("Invalid fulfilment option");
  return { name: text(customer.name, "Name", 80), mobile, service: customer.service };
}

function validateOrderInput(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) fail("Invalid order");
  if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 50) fail("Order must contain 1 to 50 items");
  const items = body.items.map(item => {
    if (!item || typeof item !== "object") fail("Invalid order item");
    const qty = Number(item.qty);
    if (!Number.isInteger(qty) || qty < 1 || qty > 20) fail("Quantity must be between 1 and 20");
    return { id: text(item.id || item._id || "", "Item id", 80, false), name: text(item.name, "Item name", 80), qty };
  });
  if (!["UPI", "Card", "Cash"].includes(body.paymentMethod)) fail("Invalid payment method");
  return { items, customer: validateCustomer(body.customer), paymentMethod: body.paymentMethod };
}

function priceOrder(input, menuItems) {
  const byId = new Map(menuItems.map(item => [String(item._id), item]));
  const byName = new Map(menuItems.map(item => [item.name, item]));
  const items = input.items.map(item => {
    const found = (item.id && byId.get(item.id)) || byName.get(item.name);
    if (!found) fail("Unknown shop item: " + item.name);
    return { name: found.name, price: found.price, qty: item.qty };
  });
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = Math.round(subtotal * 0.05);
  return { items, customer: input.customer, subtotal, tax, grand: subtotal + tax, paymentMethod: input.paymentMethod, paymentStatus: "Unverified" };
}

function validateReservation(body, now = new Date()) {
  if (!body || typeof body !== "object" || Array.isArray(body)) fail("Invalid booking");
  if (!OPTIONS[body.optionId]) fail("Invalid class option");
  const mobile = text(body.mobile, "Mobile", 10);
  if (!MOBILE.test(mobile)) fail("Mobile must be 10 digits");
  const date = text(body.date, "Date", 10);
  const parsed = new Date(date + "T00:00:00Z");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) fail("Invalid date");
  const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const days = Math.round((parsed - today) / 86400000);
  if (days < 0 || days > 90) fail("Date must be within the next 90 days");
  const time = text(body.time, "Time", 5);
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) fail("Invalid time");
  const guests = Number(body.guests);
  if (!Number.isInteger(guests) || guests < 1 || guests > 20) fail("Athletes must be between 1 and 20");
  return { optionId: body.optionId, optionName: OPTIONS[body.optionId], name: text(body.name, "Name", 80), mobile, date, time, guests, status: "Confirmed" };
}

function validateReview(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) fail("Invalid review");
  const rating = Number(body.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) fail("Rating must be a whole number from 1 to 5");
  return {
    orderId: text(body.orderId || "", "Order id", 80, false),
    rating,
    comment: text(body.comment || "", "Comment", 500, false),
    customerName: text(body.customerName || "Guest", "Name", 60)
  };
}

module.exports = { CATEGORIES, OPTIONS, MOBILE, validateMenu, validateOrderInput, priceOrder, validateReservation, validateReview };
