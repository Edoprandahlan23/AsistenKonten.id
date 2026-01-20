import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');

  return (
    <section className="container grid lg:grid-cols-2 place-items-center py-20 md:py-32 gap-10">
      <div className="text-center lg:text-start space-y-6">
        <h1 className="text-5xl md:text-6xl font-bold font-headline">
          Gak Perlu Pusing Mikirin <span className="inline bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">Caption Sosmed</span> Lagi!
        </h1>
        
        <p className="text-xl text-muted-foreground md:w-10/12 mx-auto lg:mx-0">
          Asisten AI yang buatin kalender konten 30 hari & caption viral khusus buat brand UMKM kamu.
        </p>

        <div className="space-y-4 md:space-y-0 md:space-x-4">
          <Button className="w-full md:w-1/2" size="lg" asChild style={{ backgroundColor: "hsl(var(--accent))", color: "hsl(var(--accent-foreground))" }}>
            <Link href="/dashboard">Mulai Gratis Sekarang</Link>
          </Button>
        </div>
      </div>

      <div className="z-10 relative">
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
        <div className="absolute inset-0 flex items-center justify-center p-8">
            <div className="bg-gray-900/40 backdrop-blur-sm p-6 rounded-xl text-center text-white max-w-sm">
                <h3 className="text-xl font-bold font-headline">AsistenKonten.id</h3>
                <p className="text-base mt-2">
                    Asisten AI yang buatin kalender konten 30 hari & caption viral khusus buat brand UMKM kamu.
                </p>
            </div>
        </div>
      </div>

      <div className="shadow"></div>
    </section>
  );
}
