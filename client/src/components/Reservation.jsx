import { useState, useEffect } from "react";
import { list, update, remove } from "../api.js";
import ReservationModal from "./ReservationModal.jsx";
import Icon from "./Icon.jsx";
import { offersData, reservationOptions } from "../data.js";

export default function Reservation() {
  const [reservations, setReservations] = useState([]);
  const [mobile, setMobile] = useState(() => localStorage.getItem("apex_mobile") || "");
  const [openOption, setOpenOption] = useState(null);
  const [error, setError] = useState("");

  const loadMine = (num) => {
    if (!/^\d{10}$/.test(num)) return setError("Enter your 10-digit mobile number");
    setError("");
    localStorage.setItem("apex_mobile", num);
    list("reservations", { mobile: num }).then(setReservations).catch(e => setError(e.message));
  };

  useEffect(() => { if (/^\d{10}$/.test(mobile)) loadMine(mobile); }, []);

  const tokenFor = (id) => { try { return JSON.parse(localStorage.getItem("apex_booking_tokens") || "{}")[id] || ""; } catch { return ""; } };
  const addReservation = (r) => {
    if (r.bookingToken) { try { const tokens = JSON.parse(localStorage.getItem("apex_booking_tokens") || "{}"); tokens[r._id] = r.bookingToken; localStorage.setItem("apex_booking_tokens", JSON.stringify(tokens)); } catch {} }
    localStorage.setItem("apex_mobile", r.mobile);
    setMobile(r.mobile);
    setReservations(prev => [r, ...prev]);
  };

  const cancelReservation = (id) => {
    update("reservations", id, { status: "Cancelled" }, { "x-booking-token": tokenFor(id) })
      .then(saved => setReservations(prev => prev.map(r => r._id === id ? saved : r)))
      .catch(e => setError(e.message));
  };

  const deleteReservation = (id) => {
    remove("reservations", id, { "x-booking-token": tokenFor(id) })
      .then(() => setReservations(prev => prev.filter(r => r._id !== id)))
      .catch(e => setError(e.message));
  };

  return (
    <section className="page">
      <h2 className="page-title">Book a Class</h2>
      <p className="subtitle">Pick a studio or floor slot, then lock it in with your name and mobile.</p>

      <div className="res-grid">
        {reservationOptions.map(opt => (
          <div key={opt.id} className="res-card" onClick={() => setOpenOption(opt)}>
            <Icon name={opt.icon} size={36} />
            <h4>{opt.name}</h4>
            <div className="r-cap">{opt.capacity}</div>
          </div>
        ))}
      </div>

      <h3 style={{ marginBottom: 4 }}>Active Offers</h3>
      <p className="section-sub">Deals on buddy memberships, class packs and studio buyouts.</p>
      <div className="offer-grid">
        {offersData.map(o => (
          <div key={o.title} className="offer-card">
            <span className="offer-badge">Active</span>
            <Icon name={o.icon} size={32} />
            <h4>{o.title}</h4>
            <p>{o.desc}</p>
            <span className="offer-tag">{o.tag}</span>
          </div>
        ))}
      </div>

      <h3 style={{ marginBottom: 4 }}>My Bookings</h3>
      <p className="section-sub">Enter the mobile number you booked with to see your classes.</p>
      <div className="mobile-lookup">
        <input
          value={mobile}
          onChange={e => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
          placeholder="10-digit mobile number"
          inputMode="numeric"
          maxLength={10}
        />
        <button className="btn" onClick={() => loadMine(mobile)}>Show My Bookings</button>
      </div>

      {error && <p className="err">{error}</p>}

      {reservations.length > 0 && (
        <div className="my-res-list">
          {reservations.map(r => (
            <div key={r._id} className="my-res-item">
              <div>
                <strong>{r.optionName}</strong> · {r.date} · {r.time} · {r.guests} athletes
                <div style={{ fontSize: ".8rem", color: "#8b93a0" }}>{r.name} ({r.mobile})</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span className="res-status" style={r.status === "Cancelled" ? { background: "#3a1d1d", color: "#ff8a80" } : {}}>{r.status}</span>
                {r.status !== "Cancelled" && <button className="cancel-btn" onClick={() => cancelReservation(r._id)}>Cancel</button>}
                <button className="cancel-btn" onClick={() => deleteReservation(r._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {openOption && (
        <ReservationModal
          option={openOption}
          onClose={() => setOpenOption(null)}
          onConfirm={addReservation}
        />
      )}
    </section>
  );
}
