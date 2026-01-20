import type { SVGProps } from 'react';

export const Logo = (props: SVGProps<SVGSVGElement>) => (
    <svg width="200" height="52" viewBox="0 0 200 52" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <g transform="translate(88 8)">
            <path
                d="M12 .5L14.5 9.5L23.5 12L14.5 14.5L12 23.5L9.5 14.5L.5 12L9.5 9.5z"
                fill="hsl(var(--accent))"
            />
        </g>
        <text
        x="0"
        y="48"
        className="font-headline text-xl font-extrabold"
        style={{ fill: "hsl(var(--primary))" }}
        >
        AsistenKonten
        <tspan className="font-semibold" style={{ fill: "hsl(var(--accent))" }}>.id</tspan>
        </text>
    </svg>
);

export const LoadingSpinner = (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  );
