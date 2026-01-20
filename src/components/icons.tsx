import type { SVGProps } from 'react';

export const Logo = (props: SVGProps<SVGSVGElement>) => (
    <svg width="215" height="52" viewBox="0 0 215 52" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <g>
            <path 
                d="M107.5 4 L111.63 12.6 L121 13.91 L114.25 20.5 L115.77 29.8 L107.5 25.25 L99.23 29.8 L100.75 20.5 L94 13.91 L103.37 12.6 Z"
                fill="hsl(var(--primary))"
            />
            <text
                x="107.5"
                y="48"
                textAnchor="middle"
                className="font-headline text-2xl font-extrabold"
                style={{ fill: "hsl(var(--foreground))" }}
            >
                AsistenKonten
                <tspan className="font-semibold" style={{ fill: "hsl(var(--accent))" }}>.id</tspan>
            </text>
        </g>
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
