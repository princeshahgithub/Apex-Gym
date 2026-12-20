export const CATEGORIES = ["Protein", "Pre-Workout", "Apparel", "Accessories", "Drinks", "Recovery", "Equipment"];

export const gymInfo = {
  address: "Apex Gym, Vesu Main Road, Surat",
  phone: "+91 7567671036",
  email: "hello@apexgym.in",
  timing: "5:00 AM – 11:00 PM, All Days",
  ambience: "A performance gym with a full strength floor, HIIT studio, spin bikes, recovery lounge and a supplement shop at the front desk."
};

export const hoursData = [
  ["Monday - Friday", "5:00 AM - 11:00 PM"],
  ["Saturday",        "6:00 AM - 10:00 PM"],
  ["Sunday",          "7:00 AM - 9:00 PM"]
];

export const gymFeatures = [
  { icon: "parking", title: "Free Parking", desc: "Covered two-wheeler and car parking for members." },
  { icon: "music",   title: "Coach-Led Classes", desc: "HIIT, spin, yoga and strength classes on the weekly timetable." },
  { icon: "outdoor", title: "Open-Air Deck", desc: "Functional training deck for sleds, ropes and battle sessions." },
  { icon: "sofa",    title: "Locker Rooms", desc: "Clean lockers, showers and towel service every day." },
  { icon: "party",   title: "PT Packages", desc: "1:1 coaching, form checks and custom programs on request." }
];

export const offersData = [
  { icon: "group",       title: "Buddy Membership", desc: "Join with a friend and both of you get 15% off a 3-month plan.", tag: "2 Members" },
  { icon: "celebration", title: "Group Class Pack", desc: "Book 8+ class seats in one go and unlock a free recovery shake.", tag: "8+ Seats" },
  { icon: "cafe",        title: "Studio Buyout", desc: "Reserve the HIIT studio for a private session with complimentary setup.", tag: "Full Studio" }
];

export const reservationOptions = [
  { id: "strength", name: "Strength Floor", icon: "window", capacity: "1 - 4 Athletes",
    img: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=800",
    desc: "Rack time on the main floor with bumper plates, benches and coaches on the floor.",
    features: ["Olympic platforms", "Coach on duty", "Peak-hour slots"] },
  { id: "hiit", name: "HIIT Studio", icon: "fast", capacity: "4 - 12 Athletes",
    img: "https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg?auto=compress&cs=tinysrgb&w=800",
    desc: "High-intensity interval sessions with sleds, kettlebells and timed rounds.",
    features: ["Small group", "Heart-rate focused", "Beginner friendly"] },
  { id: "spin", name: "Spin Studio", icon: "music", capacity: "6 - 18 Riders",
    img: "https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=800",
    desc: "Indoor cycling with playlists, climbs and sprint blocks led by a spin coach.",
    features: ["Bike reserved", "Night rides", "Towel included"] },
  { id: "pt", name: "Personal Training", icon: "group", capacity: "1 - 2 Athletes",
    img: "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=800",
    desc: "One-on-one or duo coaching for form, programming and accountability.",
    features: ["Custom program", "Progress tracking", "Flexible slots"] }
];

export const GYM_UPI_ID = import.meta.env.VITE_GYM_UPI_ID || "";
const TAX_RATE = 0.05;

export function billBreakdown(subtotal) {
  const tax = Math.round(subtotal * TAX_RATE);
  return { subtotal, tax, grand: subtotal + tax };
}
