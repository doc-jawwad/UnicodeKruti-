/** SSR-safe / dynamic-import loading shell — reserves height to avoid CLS. */
export default function ToolSkeleton({
  minHeight,
  label = 'Loading converter…',
}: {
  /** Optional override. Prefer CSS `.tool-skeleton` so mobile media queries apply. */
  minHeight?: number;
  label?: string;
}) {
  return (
    <div
      className="tool-skeleton"
      role="status"
      aria-busy="true"
      aria-label={label}
      style={typeof minHeight === 'number' ? { minHeight } : undefined}
    >
      <span className="tool-skeleton__pulse" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
