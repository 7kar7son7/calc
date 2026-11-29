/** DevStudioIT mark: calculator. */
export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <span className={`relative inline-grid place-items-center rounded-xl bg-brand-gradient text-white shadow-lg shadow-brand-600/30 ${className}`}>
      <svg viewBox="0 0 24 24" fill="none" className="size-[62%]" aria-hidden="true">
        <rect x="5" y="3.5" width="14" height="17" rx="2.2" stroke="currentColor" strokeWidth="2" />
        <rect x="7.5" y="5.8" width="9" height="3.2" rx="0.8" fill="currentColor" opacity="0.9" />
        <circle cx="8.6" cy="12.2" r="0.9" fill="currentColor" />
        <circle cx="12" cy="12.2" r="0.9" fill="currentColor" />
        <circle cx="15.4" cy="12.2" r="0.9" fill="currentColor" />
        <circle cx="8.6" cy="15.4" r="0.9" fill="currentColor" />
        <circle cx="12" cy="15.4" r="0.9" fill="currentColor" />
        <rect x="14.5" y="14.5" width="1.8" height="4.2" rx="0.7" fill="currentColor" />
      </svg>
    </span>
  );
}
