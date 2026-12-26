import { Chip } from "./Chip";
export function Swatch({
  color,
  selected,
  onClick,
}: {
  color: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <Chip selected={selected} onClick={onClick}>
      <span
        className={`color-dot color-${color.toLowerCase()}`}
        aria-hidden="true"
      />
      {color}
    </Chip>
  );
}
