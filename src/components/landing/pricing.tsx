import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';
import Link from 'next/link';

interface Plan {
  title: string;
  price: string;
  priceDetail: string;
  features: string[];
  isPremium?: boolean;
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
  },
  {
    title: 'Premium Plan',
    price: 'Rp 99rb',
    priceDetail: '/bulan',
    features: [
      'Kalender Konten 30 Hari',
      'Magic Caption Tanpa Batas',
      'Trend Hijacker Tanpa Batas',
      'Visual Brief Generator',
      'Analitik Sederhana',
    ],
    isPremium: true,
  },
];

export function Pricing() {
  return (
    <section id="harga" className="container py-24 sm:py-32">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 font-headline">
        Pilih Paket yang Tepat untuk Bisnismu
      </h2>
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {plans.map((plan) => (
          <Card
            key={plan.title}
            className={`flex flex-col ${plan.isPremium ? 'border-primary shadow-2xl' : ''}`}
          >
            <CardHeader>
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
              <Button asChild className="w-full" variant={plan.isPremium ? 'default' : 'secondary'} style={plan.isPremium ? { backgroundColor: "hsl(var(--accent))", color: "hsl(var(--accent-foreground))" } : {}}>
                <Link href="/dashboard">{plan.isPremium ? 'Mulai Sekarang' : 'Coba Gratis'}</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
