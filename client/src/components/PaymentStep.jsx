import { useState } from "react";
import { useCart, useUI } from "../cart.jsx";
import { create } from "../api.js";
import { GYM_UPI_ID, billBreakdown } from "../data.js";
import Icon from "./Icon.jsx";

const METHODS = [
  { id: "UPI",  icon: "upi",  name: "UPI",  sub: "GPay / PhonePe / Paytm" },
  { id: "Card", icon: "card", name: "Card", sub: "Swipe at the desk" },
  { id: "Cash", icon: "cash", name: "Cash", sub: "Pay at the desk" }
];

export default function PaymentStep() {
  const { items, total, customer, dispatch } = useCart();
  const { setStep, setOrder } = useUI();
  const [pay, setPay] = useState("UPI");
  const [placing, setPlacing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const { subtotal, tax, grand } = billBreakdown(total);
  const upiLink = `upi://pay?pa=${GYM_UPI_ID}&pn=Apex%20Gym&am=${grand}&cu=INR&tn=Shop%20Order`;
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(upiLink)}`;

  const copyUpi = () => {
    navigator.clipboard.writeText(GYM_UPI_ID);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const placeOrder = () => {
    if (placing) return;
    setPlacing(true);
    create("orders", {
      items: items.map(i => ({ id: i._id, name: i.name, qty: i.qty })),
      customer: { name: customer.name, mobile: customer.mobile, service: customer.service },
      subtotal, tax, grand,
      paymentMethod: pay
    })
      .then(saved => {
        setOrder(saved);
        dispatch({ type: "CLEAR" });
        setStep("thankyou");
      })
      .catch(e => { setError(e.message); setPlacing(false); });
  };

  return (
    <>
      <div className="payment-box" style={{ boxShadow: "none", padding: 0 }}>
        <div className="amt">Total: ₹{grand}</div>
        <div className="service-info" style={{ marginBottom: 6 }}>
          Subtotal: ₹{subtotal} &nbsp;•&nbsp; GST (5%): ₹{tax}
        </div>
        <div className="service-info">
          Fulfilment: {customer.service || "-"}<br />
          Customer: {customer.name || "-"} ({customer.mobile || "-"})
        </div>

        <div className="pay-methods">
          {METHODS.map(m => (
            <div
              key={m.id}
              className={`pay-method-card ${pay === m.id ? "sel" : ""}`}
              onClick={() => setPay(m.id)}
            >
              <Icon name={m.icon} size={30} />
              <div className="pm-name">{m.name}</div>
              <div className="pm-sub">{m.sub}</div>
            </div>
          ))}
        </div>

        {pay === "UPI" && GYM_UPI_ID && (
          <div className="qr-box">
            <p style={{ fontWeight: 700 }}>Scan &amp; Pay ₹{grand}</p>
            <img src={qrSrc} alt="UPI QR Code" />
            <div className="upi-id-row">
              <span>{GYM_UPI_ID}</span>
              <button className={`copy-btn ${copied ? "done" : ""}`} onClick={copyUpi}>{copied ? "Copied" : "Copy"}</button>
            </div>
            <p style={{ fontSize: ".8rem", color: "#8b93a0", marginTop: 10 }}>
              Scan this QR with any UPI app, or copy the UPI ID and pay manually. Payment is verified by staff before fulfilment.
            </p>
          </div>
        )}

        {pay === "UPI" && !GYM_UPI_ID && (<div className="cash-box"><p>UPI is not configured for this deployment. Choose Card or Cash and pay at the desk.</p></div>)}
        {pay !== "UPI" && (
          <div className="cash-box">
            <Icon name={pay === "Card" ? "card" : "cash"} size={40} />
            <p>
              {pay === "Card"
                ? "Pay by card at the front desk (Gym Pickup) or to the delivery staff (Home Delivery)."
                : "Pay in cash at the front desk (Gym Pickup) or to the delivery staff (Home Delivery)."}
            </p>
          </div>
        )}

        {error && <p className="err">Order could not be saved: {error}</p>}
      </div>
      <div className="drawer-footer" style={{ position: "static", border: "none", padding: "20px 0 0" }}>
        <button className="btn secondary" onClick={() => setStep("service")}>Back</button>
        <button className="btn" disabled={placing} onClick={placeOrder}>
          {placing ? "Placing…" : "Place Order"}
        </button>
      </div>
    </>
  );
}
