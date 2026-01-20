import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CalendarDays, Sparkles, TrendingUp, Image as ImageIcon } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface FeatureProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

const features: FeatureProps[] = [
  {
    icon: CalendarDays,
    title: 'Kalender Konten AI',
    description: 'Dapatkan rencana konten 30 hari penuh ide segar yang disesuaikan untuk bisnismu.',
  },
  {
    icon: Sparkles,
    title: 'Magic Caption',
    description: 'Buat caption menarik dengan berbagai gaya bahasa (Gaul, Profesional, Soft Sell) dalam sekejap.',
  },
  {
    icon: TrendingUp,
    title: 'Trend Hijacker',
    description: 'Temukan topik & hashtag yang sedang viral agar kontenmu tidak ketinggalan zaman.',
  },
  {
    icon: ImageIcon,
    title: 'Visual Brief',
    description: 'Dapatkan ide visual dan arahan kreatif untuk gambar pendukung kontenmu.',
  },
];

export function Features() {
  return (
    <section id="fitur" className="container py-24 sm:py-32 space-y-8">
      <h2 className="text-3xl lg:text-4xl font-bold md:text-center font-headline">
        Fitur Unggulan Kami
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map(({ icon: Icon, title, description }) => (
          <Card key={title} className="bg-card/50 backdrop-blur-sm transform transition-all duration-300 hover:scale-105 hover:shadow-2xl">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-4">
                <Icon className="w-6 h-6" />
              </div>
              <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent>{description}</CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
