export default function GranvilleLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="brand-lockup" aria-label="Granville Digital Network">
      <span className="brand-mark" aria-hidden="true">
        <span className="brand-mark-dot brand-mark-dot-a" />
        <span className="brand-mark-dot brand-mark-dot-b" />
        <span className="brand-mark-dot brand-mark-dot-c" />
        <svg viewBox="0 0 42 42" role="presentation">
          <path d="M8 12.5 20.5 6 34 12.5v17L20.5 36 8 29.5Z" />
          <path d="M8 12.5 20.5 20 34 12.5M20.5 20v16" />
        </svg>
      </span>
      {!compact && (
        <span className="brand-words">
          <strong>Granville</strong>
          <span>Digital Network</span>
        </span>
      )}
    </span>
  );
}
