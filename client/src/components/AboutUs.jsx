import { FeatureCard } from "./Home.jsx";
import { gymInfo, hoursData, gymFeatures } from "../data.js";

const quickFacts = [
  { value: "24/7", label: "Peak Hours" },
  { value: "7", label: "Days a Week" },
  { value: "40+", label: "Stations" },
  { value: "3", label: "Studios" }
];

export default function AboutUs() {
  return (
    <section className="page">
      <h2 className="page-title">About Apex Gym</h2>
      <p className="subtitle">{gymInfo.ambience}</p>

      <div className="about-split">
        <div className="about-story">
          <h3>Our Story</h3>
          <p>
            Apex Gym started as a strength room and grew into a full training hub —
            Olympic platforms, a HIIT studio, spin bikes and a recovery lounge under one roof.
          </p>
          <p>
            Mornings are for heavy lifts and quiet focus. Evenings fill with group classes,
            PT sessions and members stacking work on the open deck. Whether you want a
            first pull-up, a competition cycle, or just a solid hour after office, there is a slot for it.
          </p>
          <div className="fact-row">
            {quickFacts.map(f => (
              <div key={f.label} className="fact">
                <div className="fact-value">{f.value}</div>
                <div className="fact-label">{f.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="about-visual">
          <img src="https://images.pexels.com/photos/1229356/pexels-photo-1229356.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Inside the gym" />
          <div className="hero-badge">Strength floor • Class studios</div>
        </div>
      </div>

      <h3 className="about-heading">What We Offer</h3>
      <div className="feature-grid">
        {gymFeatures.map(f => <FeatureCard key={f.title} icon={f.icon} title={f.title} desc={f.desc} />)}
      </div>

      <div className="about-columns">
        <div>
          <h3 className="about-heading">Opening Hours</h3>
          <table className="hours-table">
            <tbody>
              {hoursData.map(([d, t]) => (
                <tr key={d}><td>{d}</td><td>{t}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div>
          <h3 className="about-heading">Contact &amp; Location</h3>
          <div className="contact-box">
            <p><strong>Address:</strong> {gymInfo.address}</p>
            <p><strong>Phone:</strong> <a href={"tel:" + gymInfo.phone.replace(/\s/g, "")}>{gymInfo.phone}</a></p>
            <p><strong>Email:</strong> <a href={"mailto:" + gymInfo.email}>{gymInfo.email}</a></p>
            <p><strong>Timing:</strong> {gymInfo.timing}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
