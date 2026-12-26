import type { Lang } from "@/content/types";

const STAR = "M0-1 .225-.309.951-.309.363.118.588.809 0 .382-.588.809-.363.118-.951-.309-.225-.309z";

/** Small drawn flags, the same on every device (emoji flags differ, and Windows has none). Decorative: a name always stands beside. */
export function Flag({ lang, className = "h-[15px] w-[22px]" }: { lang: Lang; className?: string }) {
  return (
    <svg viewBox="0 0 24 16" aria-hidden className={`flag shrink-0 ${className}`}>
      {lang === "en" && (
        <>
          <path fill="#012169" d="M0 0h24v16H0z" />
          <path stroke="#fff" strokeWidth="3.2" d="m0 0 24 16M24 0 0 16" />
          <path stroke="#c8102e" strokeWidth="1.3" d="m0 0 24 16M24 0 0 16" />
          <path stroke="#fff" strokeWidth="5.4" d="M12 0v16M0 8h24" />
          <path stroke="#c8102e" strokeWidth="3.2" d="M12 0v16M0 8h24" />
        </>
      )}
      {lang === "id" && (
        <>
          <path fill="#fff" d="M0 0h24v16H0z" />
          <path fill="#ce1126" d="M0 0h24v8H0z" />
        </>
      )}
      {lang === "zh" && (
        <>
          <path fill="#de2910" d="M0 0h24v16H0z" />
          <g fill="#ffde00">
            <path transform="translate(4.4 4.6) scale(2.6)" d={STAR} />
            {["8.6 1.9", "10.3 3.6", "10.3 6", "8.6 7.7"].map((at) => (
              <path key={at} transform={`translate(${at}) scale(.95)`} d={STAR} />
            ))}
          </g>
        </>
      )}
    </svg>
  );
}
