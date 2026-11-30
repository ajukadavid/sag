type IconProps = {
  name: string;
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
};

export function Icon({
  name,
  className = "",
  "aria-hidden": ariaHidden = true,
}: IconProps) {
  return (
    <span
      className={`material-symbols-outlined ${className}`.trim()}
      aria-hidden={ariaHidden}
    >
      {name}
    </span>
  );
}
