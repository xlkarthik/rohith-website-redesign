type ArrowIconProps = {
  direction?: "left" | "right";
};

export default function ArrowIcon({
  direction = "right",
}: ArrowIconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      fill="none"
      className={`ml-1 inline-block h-3 w-3 shrink-0 align-middle transition-transform duration-300 ${
        direction === "left" ? "rotate-180" : ""
      }`}
    >
      <path
        d="M4 2L8 6L4 10"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
