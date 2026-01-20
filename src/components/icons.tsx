import type { SVGProps } from 'react';

export const Logo = (props: SVGProps<SVGSVGElement>) => (
    <svg width="200" height="28" viewBox="0 0 200 28" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <text
        x="0"
        y="21"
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
