export default function BrandMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 50 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="lev-brand-grad" x1="0" y1="0" x2="50" y2="50" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFA057" />
          <stop offset="1" stopColor="#E06B1F" />
        </linearGradient>
      </defs>
      <rect width="50" height="50" rx="25" fill="url(#lev-brand-grad)" />
      <path d="M16 14H22.2V31.2H35V36.5H16V14Z" fill="white" />
      <path d="M27.2 14H33.2L36.2 21.8L30.2 24.4L27.2 14Z" fill="white" fillOpacity="0.88" />
    </svg>
  );
}
