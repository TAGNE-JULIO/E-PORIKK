type IconProps = { className?: string };

export function IconPin({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      focusable="false"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 3.6c3.4 0 6.2 2.6 6.2 6 0 4.4-6.2 10.8-6.2 10.8S5.8 14 5.8 9.6c0-3.4 2.8-6 6.2-6M12 7.6a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4" />
    </svg>
  );
}

export function IconMail({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      focusable="false"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M3.6 6.4h16.8v11.2H3.6zM3.6 6.8 12 12.8l8.4-6" />
    </svg>
  );
}

export function IconGlobe({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      focusable="false"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 3.8a8.2 8.2 0 1 1 0 16.4 8.2 8.2 0 0 1 0-16.4M3.8 12h16.4M12 3.8c2.2 2.4 3.2 5.2 3.2 8.2s-1 5.8-3.2 8.2M12 3.8c-2.2 2.4-3.2 5.2-3.2 8.2s1 5.8 3.2 8.2" />
    </svg>
  );
}
