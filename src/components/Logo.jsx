function Logo({ className = "", mono = false }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 40"
      fill="currentColor"
      aria-hidden="true"
    >
      {/* Top wave with the curling crest */}
      <path
        fill={mono ? undefined : "#1f4e79"}
        d="M3 23C12 12 26 8 37 13C33 9 35 3 41 3C47 3 50 9 46 13C53 13 59 17 61 21C53 17 45 18 38 22C27 28 13 29 3 23Z"
      />

      {/* Light highlight inside the top wave (colour version only) */}
      {!mono && (
        <path fill="#7fb8e6" d="M9 22C18 16 29 15 37 19C29 18 19 19 9 22Z" />
      )}

      {/* Long bottom wave */}
      <path
        fill={mono ? undefined : "#2f7bbf"}
        d="M5 33C19 25 37 24 50 28C55 29 59 27 62 22C61 31 54 37 44 37C32 37 19 31 5 33Z"
      />
    </svg>
  );
}

export default Logo;