import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Star } from 'lucide-react';
import Link from 'next/link';

interface Plan {
  title: string;
  price: string;
  priceDetail: string;
  features: string[];
  isPopular?: boolean;
  ctaText: string;
}

const plans: Plan[] = [
  {
    title: 'Free Plan',
    price: 'Rp 0',
    priceDetail: '/selamanya',
    features: [
      '5 Ide Konten per bulan',
      '5 Magic Caption per bulan',
      'Akses Terbatas Trend Hijacker',
    ],
    ctaText: 'Coba Gratis'
  },
  {
    title: 'Pro Plan',
    price: 'Rp 99rb',
    priceDetail: '/bulan',
    features: [
      'Kalender Konten 30 Hari',
      'Magic Caption Tanpa Batas',
      'Trend Hijacker Tanpa Batas',
      'Visual Brief Generator',
      'Analitik Sederhana',
    ],
    isPopular: true,
    ctaText: 'Mulai Sekarang'
  },
  {
    title: 'Agency Plan',
    price: 'Hubungi Kami',
    priceDetail: '',
    features: [
        'Semua di Pro Plan',
        'Manajemen banyak akun klien',
        'Laporan performa terintegrasi',
        'Dukungan prioritas',
    ],
    ctaText: 'Kontak Sales'
  },
];

export function Pricing() {
  return (
    <section id="harga" className="container py-24 sm:py-32">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 font-headline">
        Pilih Paket yang Tepat untuk Bisnismu
      </h2>
      <p className="md:w-1/2 mx-auto text-center text-muted-foreground mb-12 text-lg">
        Mulai gratis, atau dapatkan kekuatan penuh AI untuk melesatkan pertumbuhan bisnismu.
      </p>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-start">
        {plans.map((plan) => (
          <Card
            key={plan.title}
            className={`flex flex-col relative ${plan.isPopular ? 'border-primary shadow-2xl' : ''}`}
          >
            {plan.isPopular && (
                <div className="absolute top-0 -translate-y-1/2 w-full flex justify-center">
                    <div className="inline-flex items-center gap-x-2 rounded-full border border-primary bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                        <Star className="h-4 w-4" />
                        Paling Laku
                    </div>
                </div>
            )}
            <CardHeader className="pt-12">
              <CardTitle>{plan.title}</CardTitle>
              <CardDescription>
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">{plan.priceDetail}</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center">
                    <Check className="h-5 w-5 text-primary mr-2 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full" variant={plan.isPopular ? 'default' : 'secondary'} style={plan.isPopular ? { backgroundColor: "hsl(var(--accent))", color: "hsl(var(--accent-foreground))" } : {}}>
                <Link href={plan.title === 'Agency Plan' ? 'mailto:sales@asistenkonten.id' : '/dashboard'}>{plan.ctaText}</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
