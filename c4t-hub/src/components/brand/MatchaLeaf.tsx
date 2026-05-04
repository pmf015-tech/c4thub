import type { SVGProps } from "react";

export function MatchaLeaf({
  className,
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
      {...props}
    >
      <defs>
        <linearGradient id="matchaLeafFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="hsl(96 25% 70%)" stopOpacity="0.6" />
          <stop offset="100%" stopColor="hsl(96 25% 70%)" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <path
        d="M100 10C55 20 15 60 25 120c5 35 35 65 75 70 45-5 75-45 75-95C175 45 140 15 100 10z"
        fill="url(#matchaLeafFill)"
      />
      <path
        d="M100 10c0 60 30 115 75 180"
        stroke="hsl(96 25% 70%)"
        strokeOpacity="0.35"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M60 55c20 25 40 55 60 95"
        stroke="hsl(96 25% 70%)"
        strokeOpacity="0.2"
        strokeWidth="1"
        fill="none"
      />
      <path
        d="M140 55c-15 20-30 45-45 75"
        stroke="hsl(96 25% 70%)"
        strokeOpacity="0.2"
        strokeWidth="1"
        fill="none"
      />
    </svg>
  );
}
