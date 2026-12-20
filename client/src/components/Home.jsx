import Icon from "./Icon.jsx";
import Reviews from "./Reviews.jsx";

export function FeatureCard({ icon, title, desc }) {
  return (
    <div className="feature-card">
      <Icon name={icon} size={40} />
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}

export default function Home({ setPage }) {
  return (
    <section className="page">
      <div className="hero">
        <div className="hero-content">
          <div className="hero-tagline">Strength • Conditioning • Recovery</div>
          <h1>Apex Gym</h1>
          <p>Surat’s performance gym — racks, classes, coaches and a shop so you can train, fuel and recover in one place.</p>
          <div className="hero-buttons">
            <button className="btn" onClick={() => setPage("menu")}>Shop Now</button>
            <button className="btn secondary" onClick={() => setPage("reservation")}>Book a Class</button>
          </div>
        </div>
        <div className="hero-visual">
          <img src="https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Gym floor" />
          <div className="hero-badge">Open 5 AM • PT • Group Classes</div>
        </div>
      </div>
      <div className="featured">
        <h2>Why Apex?</h2>
        <div className="feature-grid">
          <FeatureCard icon="fast" title="Coach on Floor" desc="Form checks and programming help whenever the floor is open." />
          <FeatureCard icon="menu" title="Fuel Shop" desc="Protein, pre-workout, apparel and recovery gear at the front desk." />
          <FeatureCard icon="music" title="Live Classes" desc="HIIT, spin and mobility sessions on a weekly timetable." />
          <FeatureCard icon="outdoor" title="Open Deck" desc="Sleds, ropes and outdoor work without leaving the gym." />
        </div>
      </div>
      <Reviews />
    </section>
  );
}
