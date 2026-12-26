import {
  createContext,
  useContext,
  useReducer,
  useState,
  useEffect,
  useCallback,
} from "react";
import { cartKey, cartReducer, restoreCart, cartSubtotal } from "./model";
import type { CartAction, CartLine } from "./model";
import { Toast } from "../../components/ui/Toast";
type CartContextValue = {
  lines: CartLine[];
  dispatch: React.Dispatch<CartAction>;
  ready: boolean;
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (value: boolean) => void;
  add: (line: CartLine) => void;
  note: string;
  setNote: (note: string) => void;
  clear: () => void;
};
const Context = createContext<CartContextValue | null>(null);
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, dispatch] = useReducer(cartReducer, []);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState({ text: "", id: 0 });
  const [note, setNote] = useState("");
  const dismiss = useCallback(
    () => setMessage((previous) => ({ ...previous, text: "" })),
    [],
  );
  useEffect(() => {
    try {
      dispatch({
        type: "restore",
        lines: restoreCart(localStorage.getItem(cartKey)),
      });
    } catch {
      /* A session-only bag is still usable. */
    }
    setReady(true);
    const update = (event: StorageEvent) => {
      if (event.key === cartKey)
        dispatch({ type: "restore", lines: restoreCart(event.newValue) });
    };
    window.addEventListener("storage", update);
    return () => window.removeEventListener("storage", update);
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem(cartKey, JSON.stringify(lines));
      } catch {
        /* Storage may be full or blocked. */
      }
  }, [lines, ready]);
  const add = (line: CartLine) => {
    dispatch({ type: "add", line });
    setMessage((previous) => ({
      text: "Your edit has been added to the bag.",
      id: previous.id + 1,
    }));
  };
  const clear = () => {
    dispatch({ type: "clear" });
    setNote("");
    dismiss();
  };
  return (
    <Context.Provider
      value={{
        lines,
        dispatch,
        ready,
        count: lines.reduce((n, l) => n + l.qty, 0),
        subtotal: cartSubtotal(lines),
        open,
        setOpen,
        add,
        note,
        setNote,
        clear,
      }}
    >
      {children}
      <Toast
        key={message.id}
        message={message.text}
        onClose={dismiss}
        onView={() => {
          dismiss();
          setOpen(true);
        }}
      />
    </Context.Provider>
  );
}
export function useCart() {
  const cart = useContext(Context);
  if (!cart) throw new Error("CartProvider is required");
  return cart;
}
