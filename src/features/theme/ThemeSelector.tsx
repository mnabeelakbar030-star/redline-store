import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { defaultTheme, isTheme, themeKey, themes } from "./themes";
const subscribe = (callback: () => void) => {
  window.addEventListener("maison-theme", callback);
  const restore = (event: StorageEvent) => {
    if (event.key !== themeKey) return;
    document.documentElement.dataset.theme = isTheme(event.newValue)
      ? event.newValue
      : defaultTheme;
    callback();
  };
  window.addEventListener("storage", restore);
  return () => {
    window.removeEventListener("maison-theme", callback);
    window.removeEventListener("storage", restore);
  };
};
const snapshot = () => {
  const id = document.documentElement.dataset.theme;
  return isTheme(id) ? id : defaultTheme;
};
export function ThemeSelector() {
  const current = useSyncExternalStore(subscribe, snapshot, () => defaultTheme);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const close = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);
  function select(index: number) {
    const id = themes[index].id;
    document.documentElement.dataset.theme = id;
    try {
      localStorage.setItem(themeKey, id);
    } catch {
      /* Theme remains usable when storage is unavailable. */
    }
    window.dispatchEvent(new Event("maison-theme"));
  }
  return (
    <aside
      ref={root}
      className="theme-selector"
      aria-label="Store appearance"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <button
        ref={toggle}
        className="theme-toggle"
        aria-expanded={open}
        aria-controls="theme-options"
        onClick={() => setOpen(!open)}
      >
        ◐ <span>Appearance</span>
      </button>
      <div
        id="theme-options"
        className={`theme-options ${open ? "is-open" : ""}`}
        role="radiogroup"
        aria-label="Color theme"
      >
        {themes.map((theme, index) => (
          <button
            key={theme.id}
            role="radio"
            aria-checked={current === theme.id}
            tabIndex={current === theme.id ? 0 : -1}
            onClick={() => select(index)}
            onKeyDown={(event) => {
              const offset = ["ArrowRight", "ArrowDown"].includes(event.key)
                ? 1
                : ["ArrowLeft", "ArrowUp"].includes(event.key)
                  ? -1
                  : 0;
              const next =
                event.key === "Home"
                  ? 0
                  : event.key === "End"
                    ? themes.length - 1
                    : (index + offset + themes.length) % themes.length;
              if (offset || ["Home", "End"].includes(event.key)) {
                event.preventDefault();
                select(next);
                (
                  event.currentTarget.parentElement?.children[
                    next
                  ] as HTMLElement
                )?.focus();
              }
            }}
          >
            <span
              className="theme-swatch"
              style={{
                background: `linear-gradient(90deg, ${theme.swatch[0]} 50%, ${theme.swatch[1]} 50%)`,
              }}
            />
            {theme.label}
          </button>
        ))}
      </div>
    </aside>
  );
}
