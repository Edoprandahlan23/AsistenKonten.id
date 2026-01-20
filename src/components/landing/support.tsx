import Image from 'next/image';

export function Support() {
  const trakteerButtonUrl = "https://edge-cdn.trakteer.id/images/embed/trbtn-red-1.png";

  return (
    <section id="support" className="container py-24 sm:py-32">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 font-headline">
          Dukung Pengembangan AsistenKonten.id
        </h2>
        <p className="text-lg text-muted-foreground mb-8">
          Jika Anda merasa aplikasi ini bermanfaat, pertimbangkan untuk mendukung kami melalui Trakteer. Setiap dukungan Anda sangat berarti agar kami bisa terus mengembangkan fitur-fitur keren lainnya!
        </p>
        <div className="flex justify-center">
            <a href="https://trakteer.id/AsistenKonten.id" target="_blank" rel="noopener noreferrer">
                <Image
                    src={trakteerButtonUrl}
                    alt="Dukung AsistenKonten.id di Trakteer"
                    width={142}
                    height={40}
                />
            </a>
        </div>
      </div>
    </section>
  );
}
