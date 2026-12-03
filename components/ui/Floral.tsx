export function Floral({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 40" aria-hidden="true" className={`mx-auto h-8 w-48 text-gold ${className}`} fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M10 20h70M120 20h70" /><circle cx="100" cy="20" r="4" fill="currentColor" />
      {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="100" cy="9" rx="3.5" ry="7" transform={`rotate(${a} 100 20)`} />)}
      <path d="M80 20c-6-8-14-8-18 0 6 6 14 6 18 0zM120 20c6-8 14-8 18 0-6 6-14 6-18 0z" />
    </svg>
  );
}
