interface IconProps {
  className?: string;
}

export function InstagramIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.1" cy="6.9" r="1.15" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.2a9.7 9.7 0 0 0-8.35 14.65L2.2 21.8l5.1-1.35A9.75 9.75 0 1 0 12 2.2Zm0 1.8a7.95 7.95 0 1 1-4.1 14.75l-.3-.18-2.4.63.65-2.35-.2-.32A7.95 7.95 0 0 1 12 4Zm-3.1 3.9c-.2 0-.5 0-.75.28-.25.27-.95.92-.95 2.24s.97 2.6 1.1 2.78c.14.18 1.92 3.05 4.74 4.15 2.35.92 2.83.74 3.34.7.5-.05 1.63-.67 1.86-1.3.23-.65.23-1.2.16-1.31-.07-.12-.25-.18-.52-.32-.27-.14-1.63-.8-1.88-.9-.25-.09-.43-.13-.61.14-.18.27-.7.88-.85 1.06-.16.18-.32.2-.59.07a7.42 7.42 0 0 1-2.18-1.35 8.16 8.16 0 0 1-1.51-1.88c-.16-.27 0-.42.12-.55.12-.13.27-.32.4-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.6-1.47-.85-2.02-.2-.45-.4-.45-.6-.46h-.68Z" />
    </svg>
  );
}

export function RocketIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 15.5c5.5-4 7.5-8.5 7.8-12.3-3.8.3-8.3 2.3-12.3 7.8" />
      <path d="M7.5 11 3.8 12.6c-.5.2-.6.9-.1 1.2l3 2 2 3c.3.5 1 .4 1.2-.1L11.5 15" />
      <path d="M6 18c-1 .3-1.7 1-2 2 1-.3 1.7-.3 2.5-.5" />
      <circle cx="14.5" cy="9.5" r="1.6" />
    </svg>
  );
}

export function SwapIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 7.5h13l-3.2-3.2" />
      <path d="M20 16.5H7l3.2 3.2" />
    </svg>
  );
}

export function BoltIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.2 2 4.5 13.4h5.4L10.8 22l8.7-11.4h-5.4L13.2 2Z" />
    </svg>
  );
}

export function ArrowIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function PromptGlyphIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m5 7 5 5-5 5" />
      <path d="M12.5 17.5H19" />
    </svg>
  );
}

/* ---------- skill icons ---------- */
export function SkillIcon({ name, className = "w-6 h-6" }: { name: string; className?: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (name) {
    case "grid":
      return (
        <svg viewBox="0 0 24 24" {...common} className={className} aria-hidden="true">
          <rect x="3.5" y="3.5" width="7" height="7" rx="1" />
          <rect x="13.5" y="3.5" width="7" height="7" rx="1" />
          <rect x="3.5" y="13.5" width="7" height="7" rx="1" />
          <path d="m17 13.5 3.5 3.5-3.5 3.5-3.5-3.5z" />
        </svg>
      );
    case "spark":
      return (
        <svg viewBox="0 0 24 24" {...common} className={className} aria-hidden="true">
          <path d="M12 3.5c.6 4.2 1.9 5.6 6.5 6.5-4.6.9-5.9 2.3-6.5 6.5-.6-4.2-1.9-5.6-6.5-6.5 4.6-.9 5.9-2.3 6.5-6.5Z" />
          <path d="M18.5 15.5c.3 2 .9 2.7 3 3-2.1.3-2.7 1-3 3-.3-2-.9-2.7-3-3 2.1-.3 2.7-1 3-3Z" />
        </svg>
      );
    case "chip":
      return (
        <svg viewBox="0 0 24 24" {...common} className={className} aria-hidden="true">
          <rect x="7" y="7" width="10" height="10" rx="1.5" />
          <rect x="10.2" y="10.2" width="3.6" height="3.6" />
          <path d="M9 3.5V7M15 3.5V7M9 17v3.5M15 17v3.5M3.5 9H7M3.5 15H7M17 9h3.5M17 15h3.5" />
        </svg>
      );
    case "lens":
      return (
        <svg viewBox="0 0 24 24" {...common} className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="4" />
          <path d="M12 3.5V6M20.5 12H18M12 20.5V18M3.5 12H6" />
        </svg>
      );
    case "face":
      return (
        <svg viewBox="0 0 24 24" {...common} className={className} aria-hidden="true">
          <circle cx="9" cy="9" r="5.5" />
          <path d="M14.5 5.5a5.5 5.5 0 1 1-6.8 8.6" />
          <path d="M3.5 20.5c.8-3 3-4.5 5.5-4.5s4.7 1.5 5.5 4.5" />
          <path d="M15.5 16.3c2.2.2 4 1.7 4.8 4.2" />
        </svg>
      );
    case "layers":
      return (
        <svg viewBox="0 0 24 24" {...common} className={className} aria-hidden="true">
          <path d="m12 3 8.5 4.5L12 12 3.5 7.5 12 3Z" />
          <path d="m3.5 12 8.5 4.5 8.5-4.5" />
          <path d="m3.5 16.5 8.5 4.5 8.5-4.5" />
        </svg>
      );
    case "coin":
      return (
        <svg viewBox="0 0 24 24" {...common} className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7v10M15 9.2c-.6-1-1.7-1.4-3-1.4-1.6 0-2.8.8-2.8 2.1 0 2.9 5.8 1.4 5.8 4.2 0 1.3-1.3 2.1-3 2.1-1.4 0-2.5-.5-3-1.5" />
        </svg>
      );
    default:
      return <BoltIcon className={className} />;
  }
}

/* ---------- corner brackets for framed panels ---------- */
export function Corners({ className = "" }: { className?: string }) {
  const base = "absolute w-4 h-4 border-neon/70 pointer-events-none";
  return (
    <>
      <span className={`${base} ${className} top-0 left-0 border-t-2 border-l-2`} />
      <span className={`${base} ${className} top-0 right-0 border-t-2 border-r-2`} />
      <span className={`${base} ${className} bottom-0 left-0 border-b-2 border-l-2`} />
      <span className={`${base} ${className} bottom-0 right-0 border-b-2 border-r-2`} />
    </>
  );
}
