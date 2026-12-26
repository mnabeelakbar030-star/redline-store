import type { ButtonHTMLAttributes } from "react";
export function Chip({
  selected = false,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean }) {
  return (
    <button type="button" className="chip" aria-pressed={selected} {...props} />
  );
}
