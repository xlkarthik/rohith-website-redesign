export default function PianoIcon() {
  return (
    <svg
      viewBox="0 0 64 32"
      role="img"
      aria-label="Piano keyboard"
      className="h-7 w-14 text-[var(--accent)] md:h-8 md:w-16"
      fill="none"
    >
      {/* Compact keyboard outline */}
      <rect
        x="1"
        y="2"
        width="62"
        height="28"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      {/* White-key divisions */}
      {[10, 19, 28, 37, 46, 55].map((x) => (
        <path
          key={x}
          d={`M${x} 3V29`}
          stroke="currentColor"
          strokeWidth="1"
        />
      ))}

      {/* Black keys */}
      {[7, 16, 34, 43, 52].map((x) => (
        <rect
          key={x}
          x={x}
          y="3"
          width="5"
          height="14"
          rx="0.6"
          fill="currentColor"
        />
      ))}
    </svg>
  );
}
