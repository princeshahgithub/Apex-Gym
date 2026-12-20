import { createContext, useContext, useReducer, useState, useEffect, useMemo } from "react";

const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };

const CartContext = createContext(null);

const initialState = {
  items: read("apex_cart", []),
  customer: read("apex_customer", { name: "", mobile: "", service: "" })
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const found = state.items.find(i => i._id === action.item._id);
      const items = found
        ? state.items.map(i => i._id === found._id ? { ...i, qty: Math.min(20, i.qty + 1) } : i)
        : [...state.items, { ...action.item, qty: 1 }];
      return { ...state, items };
    }
    case "REMOVE": return { ...state, items: state.items.filter(i => i._id !== action.id) };
    case "INC":    return { ...state, items: state.items.map(i => i._id === action.id ? { ...i, qty: Math.min(20, i.qty + 1) } : i) };
    case "DEC":    return { ...state, items: state.items.map(i => i._id === action.id ? { ...i, qty: Math.max(1, i.qty - 1) } : i) };
    case "CLEAR":  return { ...state, items: [] };
    case "SET_CUSTOMER": return { ...state, customer: { ...state.customer, ...action.data } };
    default: return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  useEffect(() => { localStorage.setItem("apex_cart", JSON.stringify(state.items)); }, [state.items]);
  useEffect(() => { localStorage.setItem("apex_customer", JSON.stringify(state.customer)); }, [state.customer]);
  return <CartContext.Provider value={{ state, dispatch }}>{children}</CartContext.Provider>;
}

export function useCart() {
  const { state, dispatch } = useContext(CartContext);
  const total = useMemo(() => state.items.reduce((s, i) => s + i.price * i.qty, 0), [state.items]);
  const count = useMemo(() => state.items.reduce((s, i) => s + i.qty, 0), [state.items]);
  return { ...state, dispatch, total, count };
}

const UIContext = createContext(null);

export function UIProvider({ children }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [step, setStep] = useState("cart");
  const [toast, setToast] = useState("");
  const [order, setOrder] = useState(null);

  const openDrawer = (s = "cart") => { setStep(s); setDrawerOpen(true); };
  const closeDrawer = () => setDrawerOpen(false);
  const flashToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 1600);
  };

  return (
    <UIContext.Provider value={{ drawerOpen, step, setStep, openDrawer, closeDrawer, toast, flashToast, order, setOrder }}>
      {children}
    </UIContext.Provider>
  );
}

export function useUI() { return useContext(UIContext); }
