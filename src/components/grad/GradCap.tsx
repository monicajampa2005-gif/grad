import { useId } from "react";

/** Blue and gold graduation cap. Size it with a width class. */
export function GradCap({ className }: { className?: string }) {
  const id = useId();
  const cloth = `url(#${id}cloth)`;
  const band = `url(#${id}band)`;
  const gold = `url(#${id}gold)`;
  return (
    <svg aria-hidden viewBox="0 0 300 255" className={className}>
      <defs>
        <linearGradient id={`${id}cloth`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a4ae0" />
          <stop offset=".5" stopColor="#1d1d86" />
          <stop offset="1" stopColor="#0a0a3c" />
        </linearGradient>
        <linearGradient id={`${id}band`}>
          <stop offset="0" stopColor="#10104f" />
          <stop offset=".45" stopColor="#3a3acb" />
          <stop offset="1" stopColor="#07072a" />
        </linearGradient>
        <linearGradient id={`${id}gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3b8" />
          <stop offset=".5" stopColor="#ffc42e" />
          <stop offset="1" stopColor="#c77a00" />
        </linearGradient>
      </defs>
      {/* Head piece */}
      <path d="M68 112V172Q150 226 232 172V112L150 150Z" fill={band} stroke="#7f86ff" />
      <path d="M68 160Q150 214 232 160V172Q150 226 68 172Z" fill={gold} />
      {/* Board */}
      <path d="M8 90 150 150 292 90V101L150 162 8 101Z" fill={gold} />
      <path d="M150 28 292 90 150 150 8 90Z" fill={cloth} stroke="#ffd566" strokeWidth="2" />
      <path d="M150 40 262 89 150 137 38 89Z" fill="none" stroke="#fff" strokeOpacity=".18" />
      {/* Tassel */}
      <path d="M150 90Q220 84 258 106V178" fill="none" stroke="#ffc42e" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="150" cy="90" rx="11" ry="6" fill={gold} />
      <circle cx="258" cy="180" r="9" fill={gold} />
      <path d="M250 186 243 240Q258 248 273 240L266 186Z" fill={gold} />
      <path d="M253 192 250 241M258 192V244M263 192 266 241" stroke="#a86400" strokeWidth="1.3" />
    </svg>
  );
}
