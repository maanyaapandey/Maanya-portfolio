type Props = {
  /** Describes exactly what asset belongs here, e.g. "Portrait — Maanya Pandey". */
  label: string;
  /** Tailwind aspect class, e.g. "aspect-video" or "aspect-[4/5]". */
  aspect?: string;
  className?: string;
};

/**
 * Professional labeled placeholder. Used instead of fake screenshots
 * until real assets are provided.
 */
export default function PlaceholderFrame({
  label,
  aspect = "aspect-video",
  className = "",
}: Props) {
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={`${aspect} ${className} surface-luminous flex w-full items-center justify-center rounded-2xl border border-dashed border-line`}
    >
      <p className="max-w-xs px-6 text-center text-sm text-muted">{label}</p>
    </div>
  );
}
