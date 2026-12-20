import { useState } from "react";
import { create } from "../api.js";
import { gymInfo } from "../data.js";
import Icon from "./Icon.jsx";

export default function ReservationModal({ option, onClose, onConfirm }) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(1);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(null);
  const today = new Date().toISOString().slice(0, 10);
  const bulkOffer = Number(guests) >= 8;

  const submit = () => {
    if (!name.trim()) return setError("Enter your name");
    if (!/^\d{10}$/.test(mobile)) return setError("Enter a valid 10-digit mobile number");
    if (!date) return setError("Select a class date");
    if (!time) return setError("Select a class time");
    if (!guests || Number(guests) < 1) return setError("Enter number of athletes");
    setError("");
    setSaving(true);
    create("reservations", {
      optionId: option.id,
      optionName: option.name,
      name, mobile, date, time,
      guests: Number(guests)
    })
      .then(saved => { onConfirm(saved); setDone(saved); })
      .catch(e => setError(e.message))
      .finally(() => setSaving(false));
  };

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <div className="drawer-sheet" onClick={e => e.stopPropagation()}>
        <div className="drawer-handle"></div>
        <div className="drawer-head">
          <h3>{done ? "Class Confirmed" : option.name}</h3>
          <button className="drawer-close" onClick={onClose}>✕</button>
        </div>
        <div className="res-modal-body">
          {done ? (
            <div className="thanks" style={{ boxShadow: "none", margin: 0, padding: "10px 0 0" }}>
              <Icon name="success" size={56} />
              <h1>You're booked!</h1>
              <p>Your class slot is locked in.</p>
              <p>Booking ID: <span className="order-tag">{done._id}</span></p>
              <p>{option.name} · {done.date} · {done.time} · {done.guests} athletes</p>
              <button className="btn" style={{ marginTop: 18 }} onClick={onClose}>Done</button>
            </div>
          ) : (
            <>
              <img className="res-modal-img" src={option.img} alt={option.name} />
              <p>{option.desc}</p>
              <p style={{ margin: "10px 0", fontWeight: 700 }}>Capacity: {option.capacity}</p>
              <ul className="res-detail-list">
                {option.features.map(f => <li key={f}>{f}</li>)}
              </ul>

              <div className="details-box" style={{ boxShadow: "none", padding: 0, background: "transparent" }}>
                <h4>About Apex Gym</h4>
                <p style={{ color: "#9aa3b2", margin: "6px 0" }}>{gymInfo.ambience}</p>
                <p><strong>Address:</strong> {gymInfo.address}</p>
                <p><strong>Timing:</strong> {gymInfo.timing}</p>
                <p><strong>Phone:</strong> {gymInfo.phone}</p>
              </div>

              <h4 style={{ marginTop: 22, marginBottom: 10 }}>Book This Slot</h4>
              <div className="details-row">
                <div className="field">
                  <label>Full Name *</label>
                  <input value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name" />
                </div>
                <div className="field">
                  <label>Mobile Number *</label>
                  <input value={mobile} onChange={e => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="10-digit mobile number" inputMode="numeric" maxLength={10} />
                </div>
                <div className="field">
                  <label>Date *</label>
                  <input type="date" min={today} value={date} onChange={e => setDate(e.target.value)} />
                </div>
                <div className="field">
                  <label>Time *</label>
                  <input type="time" value={time} onChange={e => setTime(e.target.value)} />
                </div>
                <div className="field">
                  <label>Athletes *</label>
                  <input type="number" min="1" max="20" value={guests} onChange={e => setGuests(e.target.value.replace(/\D/g, "").slice(0, 2))} />
                </div>
              </div>
              {bulkOffer && (
                <div className="offer-banner">
                  You qualify for the Group Class Pack — book 8+ seats and mention the free recovery shake at the desk.
                </div>
              )}
              {error && <p className="err">{error}</p>}
              <div className="drawer-footer" style={{ position: "static", border: "none", padding: "20px 0 0" }}>
                <button className="btn secondary" onClick={onClose}>Cancel</button>
                <button className="btn" disabled={saving} onClick={submit}>{saving ? "Booking…" : "Reserve Now"}</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
