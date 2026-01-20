const logos = [
    'Forbes',
    'TechCrunch',
    'The Verge',
    'Wired',
    'CNBC',
    'Bloomberg',
];

export function SocialProof() {
  return (
    <section id="social-proof" className="py-12 bg-muted/30">
      <div className="container">
        <div className="flex flex-col items-center justify-center gap-6 text-center">
            <p className="text-sm font-semibold text-muted-foreground tracking-wider">
                Telah digunakan oleh 500+ UMKM Indonesia
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
                {logos.map((logo) => (
                    <span key={logo} className="text-lg font-semibold text-muted-foreground/80">
                        {logo}
                    </span>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}
