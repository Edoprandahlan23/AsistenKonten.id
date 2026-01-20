import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CalendarDays, Sparkles, TrendingUp, Image as ImageIcon } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface FeatureBenefit {
  icon: LucideIcon;
  feature: string;
  benefit: string;
}

const featureBenefits: FeatureBenefit[] = [
  {
    icon: CalendarDays,
    feature: 'Kalender Konten 30 Hari',
    benefit: 'Konsisten posting tanpa perlu mikir tiap hari.',
  },
  {
    icon: Sparkles,
    feature: 'AI Caption Lokal',
    benefit: 'Bahasa yang nyambung sama selera pasar Indonesia.',
  },
  {
    icon: TrendingUp,
    feature: 'Trend Hijacker',
    benefit: 'Kontenmu selalu relevan dengan apa yang lagi viral.',
  },
];

export function Features() {
  return (
    <section id="fitur" className="container py-24 sm:py-32">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl lg:text-4xl font-bold font-headline mb-4">
          Bukan Sekedar Fitur, Ini Manfaatnya
        </h2>
        <p className="text-lg text-muted-foreground mb-12">
            Setiap fitur dirancang untuk memberikan hasil nyata bagi bisnis Anda.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {featureBenefits.map(({ icon: Icon, feature, benefit }) => (
            <div key={feature} className="text-center">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4 mx-auto">
                    <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature}</h3>
                <p className="text-muted-foreground">{benefit}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
