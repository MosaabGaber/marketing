export function Logo() {
  return (
    <span dir="ltr" className="inline-flex items-center gap-2 text-lg font-bold text-white">
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <path
          d="M12 4h8M13.5 4v8.5L6 25a2 2 0 0 0 1.7 3h16.6A2 2 0 0 0 26 25L18.5 12.5V4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M10.5 21.5l4-3 3 2 3.5-4 3 5.5a2 2 0 0 1-1.7 3H9.7a1.3 1.3 0 0 1-1.1-2z" fill="#ff7a1a" />
      </svg>
      Growth Lab
    </span>
  );
}
