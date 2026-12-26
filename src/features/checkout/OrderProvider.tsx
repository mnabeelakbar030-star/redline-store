import { createContext, useContext, useState } from "react";
import type { DemoReceipt } from "./submitOrder";
const Context = createContext<{
  receipt: DemoReceipt | null;
  setReceipt: (receipt: DemoReceipt) => void;
} | null>(null);
export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [receipt, setReceipt] = useState<DemoReceipt | null>(null);
  return (
    <Context.Provider value={{ receipt, setReceipt }}>
      {children}
    </Context.Provider>
  );
}
export function useOrder() {
  const order = useContext(Context);
  if (!order) throw new Error("OrderProvider is required");
  return order;
}
