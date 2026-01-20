import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function FinalCta() {
  return (
    <section id="final-cta" className="py-24 sm:py-32 bg-primary/5">
      <div className="container text-center max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 font-headline">
            Siap buat kontenmu viral hari ini?
        </h2>
        <p className="text-muted-foreground mb-8 text-lg">
            Bergabunglah dengan ratusan UMKM lain yang sudah merasakan kemudahannya. Tidak ada risiko, hanya peluang.
        </p>
        <Button size="lg" asChild style={{ backgroundColor: "hsl(var(--accent))", color: "hsl(var(--accent-foreground))" }}>
            <Link href="/dashboard">Daftar Sekarang - Gratis!</Link>
        </Button>
      </div>
    </section>
  );
}
