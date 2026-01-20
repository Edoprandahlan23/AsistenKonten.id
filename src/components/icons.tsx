import type { SVGProps } from 'react';

export const Logo = (props: SVGProps<SVGSVGElement>) => (
    <svg width="215" height="52" viewBox="0 0 215 52" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <g>
            <g transform="translate(4, 2)">
                <path 
                    d="M21 2C10.4 2 2 9.2 2 19C2 28.8 10.4 36 21 36C23.3 36 25.5 35.6 27.5 34.8L37 40L34.2 31.4C38.3 28.4 41 24 41 19C41 9.2 31.6 2 21 2Z"
                    fill="hsl(var(--primary))"
                />
                 <path 
                    d="M21 10L23.58 15.42L29 16L24.21 19.82L25.83 25L21 21.8L16.17 25L17.79 19.82L13 16L18.42 15.42L21 10Z"
                    fill="hsl(var(--primary-foreground))"
                />
            </g>
            
            <text
                x="50"
                y="35"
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
