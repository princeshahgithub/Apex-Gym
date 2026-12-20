import { useState, useEffect } from "react";
import { CartProvider, UIProvider } from "./cart.jsx";
import Navbar from "./components/Navbar.jsx";
import Home from "./components/Home.jsx";
import MenuPage from "./components/MenuPage.jsx";
import Reservation from "./components/Reservation.jsx";
import AboutUs from "./components/AboutUs.jsx";
import Admin from "./components/Admin.jsx";
import CartDrawer, { CartBar, Toast } from "./components/CartDrawer.jsx";

const VALID_PAGES = ["home", "menu", "reservation", "about", "admin"];
function pageFromHash() {
  const p = window.location.hash.replace("#", "");
  return VALID_PAGES.includes(p) ? p : "home";
}

export default function App() {
  const [page, setPage] = useState(pageFromHash);

  useEffect(() => { window.scrollTo(0, 0); }, [page]);
  useEffect(() => {
    const onHash = () => setPage(pageFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const go = (p) => {
    window.location.hash = p;
    setPage(p);
  };

  const renderPage = () => {
    switch (page) {
      case "menu":        return <MenuPage />;
      case "reservation": return <Reservation />;
      case "about":       return <AboutUs />;
      case "admin":       return <Admin />;
      default:            return <Home setPage={go} />;
    }
  };

  return (
    <CartProvider>
      <UIProvider>
        <Navbar page={page} setPage={go} />
        {renderPage()}
        <CartBar />
        <CartDrawer />
        <Toast />
      </UIProvider>
    </CartProvider>
  );
}
