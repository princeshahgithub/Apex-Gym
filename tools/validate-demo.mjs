import { readFileSync, existsSync } from "node:fs";
const html = readFileSync(new URL("../docs/index.html", import.meta.url), "utf8");
const iconDir = new URL("../docs/icons/", import.meta.url);
const checks = [
  ["bg color", html.includes("#0f1218")],
  ["card color", html.includes("#1c2028")],
  ["accent color", html.includes("#c8ff4d")],
  ["border color", html.includes("#2a3140")],
  ["alert color", html.includes("#ff4d4d")],
  ["brand", html.includes("Apex Gym")],
  ["nav pages", ["Home", "Shop", "Classes", "About Us", "Admin", "Cart"].every((s) => html.includes(s))],
  ["hero", html.includes("Strength • Conditioning • Recovery") && html.includes("Shop Now") && html.includes("Book a Class")],
  ["why apex", html.includes("Why Apex?") && html.includes("Coach on Floor") && html.includes("Fuel Shop")],
  ["reviews", html.includes("What Members Say") && html.includes("Sample review")],
  ["shop title", html.includes("Gym Shop") && html.includes("Add to Cart")],
  ["categories", ["Protein", "Pre-Workout", "Apparel", "Accessories", "Drinks", "Recovery", "Equipment"].every((s) => html.includes(s))],
  ["seed items", html.includes("Whey Isolate 1kg") && html.includes("Jump Rope Pro") && html.includes("3499")],
  ["classes", html.includes("Book a Class") && html.includes("Strength Floor") && html.includes("HIIT Studio") && html.includes("Spin Studio") && html.includes("Personal Training")],
  ["offers", html.includes("Active Offers") && html.includes("Buddy Membership") && html.includes("Group Class Pack")],
  ["my bookings", html.includes("My Bookings") && html.includes("Show My Bookings") && html.includes("9876543210")],
  ["about", html.includes("About Apex Gym") && html.includes("Our Story") && html.includes("Opening Hours") && html.includes("Vesu Main Road, Surat")],
  ["cart drawer", html.includes("Your Cart") && html.includes("Proceed to Checkout")],
  ["checkout service", html.includes("Gym Pickup") && html.includes("Home Delivery") && html.includes("Customer Details")],
  ["payment methods", html.includes("GPay / PhonePe / Paytm") && html.includes("Swipe at the desk") && html.includes("Pay at the desk")],
  ["gst bill", html.includes("GST (5%)") && html.includes("bill-box") && html.includes("Order Placed")],
  ["unverified payment", html.includes("Unverified")],
  ["upi not configured", html.includes("UPI is not configured for this demo")],
  ["no upi id value", !/@(okhdfcbank|okaxis|okicici|oksbi|paytm|ybl|upi)\b/i.test(html) && !html.includes("upi://pay")],
  ["no qr leak", !html.includes("qrserver")],
  ["no card fields", !/cvv|card number/i.test(html)],
  ["admin demo", html.includes("Admin Login") && html.includes("Open Sample Admin (Demo)") && html.includes("Admin Panel")],
  ["no default admin", html.includes("no default admin password") && html.includes("ADMIN_PASSWORD")],
  ["admin crud", html.includes("Add Shop Item") && html.includes("Shop Items") && html.includes("Orders (") && html.includes("Reviews (")],
  ["static label", html.includes("Static demo with sample data")],
  ["server limits", html.includes("Express server, MongoDB and payment processing do not run on GitHub Pages")],
  ["session only", html.includes("stay in this browser session only")],
  ["escaping", html.includes("function esc(")],
  ["iife scope", html.includes("(function(){") && html.includes('"use strict"')],
  ["no html comments", !html.includes("<!--")],
  ["no js line comments", !/^\s*\/\//m.test(html)],
  ["no console", !html.includes("console.")],
  ["icons present", ["logo", "fast", "music", "upi", "card", "cash", "success"].every((n) => existsSync(new URL(n + ".svg", iconDir)))],
  ["responsive", html.includes("@media (max-width:760px)")]
];
let failed = 0;
for (const [name, ok] of checks) {
  if (!ok) { console.log("FAIL " + name); failed++; }
}
console.log(checks.length + " checks, " + failed + " failures");
process.exit(failed ? 1 : 0);
