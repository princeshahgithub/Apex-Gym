import { useState } from "react";
import { useCart, useUI } from "../cart.jsx";
import { create } from "../api.js";
import { gymInfo } from "../data.js";
import Icon from "./Icon.jsx";

function Receipt({ order }) {
  const ordered = new Date(order.createdAt);
  const due = new Date(ordered.getTime() + 15 * 60000);
  const time = d => d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const isDelivery = order.customer.service === "Home Delivery";

  return (
    <div className="bill-box">
      <div className="bill-shop">Apex Gym - {gymInfo.phone}</div>

      <div className="bill-shopinfo">
        <div>{gymInfo.address}</div>
      </div>

      <hr className="bill-hr" />
      <div className="bill-ordertype">{isDelivery ? "Home Delivery (Online)" : "Gym Pickup (Online)"}</div>
      <hr className="bill-hr" />

      <div className="bill-head">
        <strong>{order.customer.name}</strong>
        <span>{order.customer.mobile}</span>
      </div>

      <div className="bill-times">
        Ordered: {ordered.toLocaleDateString()} {time(ordered)}<br />
        {isDelivery ? `Dispatch: ${time(due)}` : "Pickup at front desk"}
      </div>

      <div className="bill-items">
        {order.items.map(i => (
          <div key={i._id} className="bill-row">
            <span className="item-name">{i.name} × {i.qty}</span>
            <span>₹{i.price * i.qty}</span>
          </div>
        ))}
      </div>

      <div className="bill-sum-row"><span>Subtotal</span><span>₹{order.subtotal}</span></div>
      <div className="bill-sum-row"><span>GST (5%)</span><span>₹{order.tax}</span></div>
      <div className="bill-total-row"><span>Total</span><span>₹{order.grand}</span></div>

      <div className="bill-pay-row">
        <span>{order.paymentMethod}</span>
        <span>{order.paymentMethod === "UPI" ? "Payment to verify" : "Pay at desk"}</span>
      </div>

      <div className="bill-meta">Order ID: {order._id}</div>

      <div className="bill-footer">
        Train hard. See you on the floor.<br />
        Apex Gym
      </div>
    </div>
  );
}

export default function ThankYouStep() {
  const { dispatch } = useCart();
  const { order, closeDrawer } = useUI();

  const [phase, setPhase] = useState("bill");
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [reviewErr, setReviewErr] = useState("");

  if (!order) return <p className="drawer-empty">No order to show.</p>;

  const finish = () => {
    dispatch({ type: "SET_CUSTOMER", data: { name: "", mobile: "", service: "" } });
    closeDrawer();
  };

  const submitReview = () => {
    if (rating < 1) return setReviewErr("Please select a star rating");
    setReviewErr("");
    create("reviews", {
      orderId: order._id,
      rating,
      comment: reviewText.trim(),
      customerName: order.customer.name
    })
      .then(() => setPhase("done"))
      .catch(e => setReviewErr(e.message));
  };

  return (
    <div style={{ padding: "10px 0 0" }}>
      {phase === "bill" && (
        <>
          <div className="thanks" style={{ boxShadow: "none", margin: 0, padding: 0 }}>
            <Icon name="success" size={56} />
            <h1>Thank You!</h1>
            <p>Your shop order has been placed.</p>
          </div>

          <Receipt order={order} />

          <div className="drawer-footer" style={{ position: "static", border: "none", padding: "16px 0 0" }}>
            <button className="btn secondary" onClick={() => window.print()}>Print Bill</button>
            <button className="btn" onClick={() => setPhase("review")}>Continue</button>
          </div>
        </>
      )}

      {phase === "review" && (
        <>
          <div className="thanks" style={{ boxShadow: "none", margin: 0, padding: 0 }}>
            <h1 style={{ fontSize: "1.6rem" }}>Rate Your Experience</h1>
            <p>How was Apex today?</p>
          </div>
          <div className="star-row">
            {[1, 2, 3, 4, 5].map(n => (
              <span
                key={n}
                className={`star ${n <= (hoverRating || rating) ? "on" : ""}`}
                onClick={() => setRating(n)}
                onMouseEnter={() => setHoverRating(n)}
                onMouseLeave={() => setHoverRating(0)}
              >★</span>
            ))}
          </div>
          <textarea
            className="review-textarea"
            placeholder="Tell us about the gym, shop or your class (optional)"
            value={reviewText}
            onChange={e => setReviewText(e.target.value)}
          />
          {reviewErr && <p className="err">{reviewErr}</p>}
          <div className="drawer-footer" style={{ position: "static", border: "none", padding: "16px 0 0" }}>
            <button className="btn secondary" onClick={finish}>Skip</button>
            <button className="btn" onClick={submitReview}>Submit Review</button>
          </div>
        </>
      )}

      {phase === "done" && (
        <div className="thanks" style={{ boxShadow: "none", margin: 0, padding: 0 }}>
          <Icon name="success" size={56} />
          <h1>Thanks for the feedback!</h1>
          <p>See you on the floor at Apex Gym.</p>
          <button className="btn" style={{ marginTop: 18 }} onClick={finish}>Done</button>
        </div>
      )}
    </div>
  );
}
