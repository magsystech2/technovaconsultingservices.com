/** The TN mark, redrawn from the company logo without the thin circuit lines, which vanish at menu size. */
export function Mark({ className, light }: { className?: string; light?: boolean }) {
  const id = light ? "mark-light" : "mark";
  return (
    <svg viewBox="40 30 1340 1160" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#12c2ff" /><stop offset="1" stopColor="#0579ec" /></linearGradient>
      </defs>
      <path fill={light ? "#fff" : "#062c74"} d="M192 497H833L699 629H475V1038L337 1174V629H59Z" />
      <path fill={`url(#${id})`} d="M544 676H585L856 919V606L966 498V1172L653 888V1068L544 1170Z" />
      <path fill={`url(#${id})`} d="M962 45 1000 373 1247 163 1050 405 1195 348 1066 425 1363 418 1073 479 1214 539 1076 506 1265 700 1033 527 1063 630 991 486 1023 413 955 464 618 441 895 420 698 205 919 382 873 238 942 376Z" />
    </svg>
  );
}

export function Logo({ light }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <Mark light={light} className="h-11 w-auto" />
      <span className="grid leading-none">
        <span className={`font-display text-[1.4375rem] font-bold tracking-[-0.02em] ${light ? "text-white" : "text-[#062c74]"}`}>
          Tech<span className={light ? "text-azure" : "text-blue"}>Nova</span>
        </span>
        <span className={`mt-1 text-[0.75rem] font-medium ${light ? "text-pale" : "text-soft"}`}>Consulting Services</span>
      </span>
    </span>
  );
}
