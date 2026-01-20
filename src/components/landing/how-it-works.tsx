import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { FileText, Sparkles, Send } from "lucide-react";

interface Step {
    title: string;
    description: string;
    icon: React.ElementType;
}

const steps: Step[] = [
    {
        title: "1. Input Info Bisnis",
        description: "Input nama & jenis bisnismu.",
        icon: FileText,
    },
    {
        title: "2. Generate Konten",
        description: "Klik tombol untuk membuat konten secara otomatis.",
        icon: Sparkles,
    },
    {
        title: "3. Salin & Posting",
        description: "Salin konten dan posting ke Instagram/TikTok.",
        icon: Send,
    },
];

export function HowItWorks() {
    const howItWorksImage = PlaceHolderImages.find(p => p.id === 'how-it-works');
  return (
    <section id="how-it-works" className="container text-center py-24 sm:py-32 bg-muted/30 rounded-lg">
      <h2 className="text-3xl md:text-4xl font-bold mb-4 font-headline">
        Cuma Butuh 3 Langkah Mudah
      </h2>
      <p className="md:w-3/4 mx-auto text-muted-foreground mb-12 text-lg">
        Lupakan proses yang ribet. Dengan AsistenKonten.id, semua jadi praktis.
      </p>

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col gap-8 text-left">
          {steps.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex gap-4 items-start">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary flex-shrink-0">
                    <Icon className="w-6 h-6" />
                </div>
                <div>
                    <h3 className="text-xl font-semibold mb-1">{title}</h3>
                    <p className="text-muted-foreground">
                        {description}
                    </p>
                </div>
            </div>
          ))}
        </div>
        {howItWorksImage && (
            <div className="z-10">
                <Image
                    src={howItWorksImage.imageUrl}
                    alt={howItWorksImage.description}
                    width={600}
                    height={400}
                    className="rounded-lg shadow-xl"
                    data-ai-hint={howItWorksImage.imageHint}
                />
            </div>
        )}
      </div>
    </section>
  );
}
