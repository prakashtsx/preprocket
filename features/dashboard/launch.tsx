// Decorative flight path. All movement stays inside the illustration's reserved space.
export function Launch() {
  return (
    <svg viewBox="0 0 300 238" fill="none" aria-hidden
      className="pointer-events-none absolute [overflow-anchor:none] -right-2 w-[39%] max-w-80 text-teal-700 @min-[570px]/mission:top-1/2 @min-[570px]/mission:-translate-y-1/2 @max-[570px]/mission:bottom-0 @max-[570px]/mission:max-w-28 dark:text-teal-300">
      <g stroke="currentColor" strokeWidth=".8">
        <circle cx="163" cy="119" r="103" opacity=".15"/>
        <circle cx="163" cy="119" r="81" opacity=".3" strokeDasharray="2 5"/>
        <ellipse cx="158" cy="128" rx="151" ry="42" transform="rotate(-27 158 128)" opacity=".32"/>
        <path d="M18 157 91 84m-4-28 31-31m52 192 94-94m-26 66 22-22" opacity=".35"/>
      </g>
      <g fill="currentColor">
        <circle cx="61" cy="106" r="3"/>
        <circle cx="239" cy="50" r="3"/>
        <circle cx="219" cy="178" r="2.5"/>
        <path d="m90 52 2 8 8 2-8 2-2 8-2-8-8-2 8-2zm147 69 2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>
      </g>
      <g className="motion-safe:animate-in motion-safe:duration-1000 motion-safe:ease-out motion-safe:slide-in-from-bottom-6 motion-safe:slide-in-from-left-6">
        <g className="motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover/mission:translate-x-1 motion-safe:group-hover/mission:-translate-y-1 motion-safe:group-focus-within/mission:-translate-y-1">
          <g transform="translate(164 111) rotate(43)">
            <path d="M-11 57 0 159 11 57" fill="#2dd4bf" opacity=".19"/>
            <path d="M-10 56Q-16 78 0 114Q16 78 10 56" fill="#14b8a6"/>
            <path d="M-6 56Q-10 70 0 92Q10 70 6 56" fill="#99f6e4"/>
            <path d="M-15 38H15L19 57Q0 64-19 57Z" fill="#164e54"/>
            <path d="M-17 50H17L18 54H-18Z" fill="#41777a"/>
            <path d="M-22 2Q-57 14-49 65L-22 41H22L49 65Q57 14 22 2Z" fill="#0d9488"/>
            <path d="M-22 2Q-57 14-49 65L-42 40Q-34 22-21 20ZM22 2Q57 14 49 65L41 36Q34 23 22 20Z" fill="#5eead4"/>
            <path d="M0-83Q-45-41-23 44Q0 53 23 44Q45-41 0-83Z" fill="#d9ebed" stroke="#0f766e" strokeWidth="1"/>
            <path d="M0-82Q-30-42-19 35Q-5 40 5 35Q19-41 0-82Z" fill="#fff"/>
            <path d="M0-82Q28-28 11 47L23 44Q45-41 0-82Z" fill="#80aebb" opacity=".6"/>
            <path d="M0-84Q-15-70-23-46Q0-37 23-46Q15-70 0-84Z" fill="#14b8a6"/>
            <path d="M0-84Q-15-67-18-45L-8-43Q-7-68 0-84Z" fill="#5eead4"/>
            <path d="M0-84Q11-64 13-43L23-46Q15-70 0-84Z" fill="#0d9488"/>
            <circle cy="-12" r="19" fill="#a7cbd0"/>
            <circle cy="-13" r="17" fill="#235767" stroke="#fff" strokeWidth="2"/>
            <circle cy="-13" r="12" fill="#092833"/>
            <path d="M-11-11Q-10-25 4-23Z" fill="#99f6e4"/>
            <path d="M-25 34Q0 41 25 34L23 44Q0 52-23 44Z" fill="#0d9488"/>
            <path d="M0 11Q-12 36 0 67Q12 36 0 11Z" fill="#2dd4bf"/>
            <path d="M0 11V67Q12 36 0 11Z" fill="#0f766e"/>
          </g>
        </g>
      </g>
    </svg>
  );
}
