import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');

  return (
    <section className="container grid lg:grid-cols-2 place-items-center py-20 md:py-32 gap-10">
      <div className="text-center lg:text-start space-y-6">
        <main className="text-5xl md:text-6xl font-bold font-headline">
          <h1 className="inline">
            <span className="inline bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Konten Medsos
            </span>{" "}
            Jadi Gampang
          </h1>{" "}
          untuk{" "}
          <h2 className="inline">
            <span className="inline bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              UMKM
            </span>
          </h2>
        </main>

        <p className="text-xl text-muted-foreground md:w-10/12 mx-auto lg:mx-0">
          Dari ide konten, caption, sampai trending topik, semua otomatis. Fokus jualan, biar konten kami yang urus.
        </p>

        <div className="space-y-4 md:space-y-0 md:space-x-4">
          <Button className="w-full md:w-1/3" size="lg" asChild style={{ backgroundColor: "hsl(var(--accent))", color: "hsl(var(--accent-foreground))" }}>
            <Link href="/dashboard">Coba Gratis</Link>
          </Button>
        </div>
      </div>

      <div className="z-10">
        {heroImage && (
             <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                width={700}
                height={500}
                className="rounded-lg shadow-2xl"
                data-ai-hint={heroImage.imageHint}
              />
        )}
      </div>

      <div className="shadow"></div>
    </section>
  );
}
