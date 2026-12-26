import { useRouterState } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
export function RouteFocus() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const previous = useRef(pathname);
  useEffect(() => {
    if (previous.current !== pathname) {
      document.getElementById("main")?.focus({ preventScroll: true });
      previous.current = pathname;
    }
  }, [pathname]);
  return null;
}
