import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="container grid grid-cols-1 place-items-center py-20 md:py-32 gap-10">
      <div className="text-center space-y-6">
        <h1 className="text-5xl md:text-6xl font-bold font-headline">
          Gak Perlu Pusing Mikirin <span className="inline bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">Caption Sosmed</span> Lagi!
        </h1>
        
        <p className="text-xl text-muted-foreground md:w-10/12 mx-auto">
          Asisten AI yang buatin kalender konten 30 hari & caption viral khusus buat brand UMKM kamu.
        </p>

        <div className="space-y-4 md:space-y-0 md:space-x-4">
          <Button className="w-full md:w-auto" size="lg" asChild style={{ backgroundColor: "hsl(var(--accent))", color: "hsl(var(--accent-foreground))" }}>
            <Link href="/dashboard">Mulai Gratis Sekarang</Link>
          </Button>
        </div>
      </div>

      <div className="shadow"></div>
    </section>
  );
}
