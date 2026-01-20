"use client";

import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
    {
        name: "Rina",
        business: "Owner Kopi Pagi",
        testimonial: "AsistenKonten.id bener-bener game-changer! Dulu pusing tiap hari mikirin konten, sekarang tinggal klik, jadi deh. Penjualan jadi lebih rame!",
        avatar: "R"
    },
    {
        name: "Budi",
        business: "Fashion Lokal",
        testimonial: "Gak nyangka caption-nya bisa pas banget sama gaya brand saya. Udah gitu ada saran hashtag trending, jadi lebih gampang FYP.",
        avatar: "B"
    },
    {
        name: "Santi",
        business: "Kue Kering Lebaran",
        testimonial: "Untuk bisnis musiman kayak saya, ini ngebantu banget buat jaga engagement. Kalender kontennya bikin semua terencana.",
        avatar: "S"
    },
    {
        name: "Joko",
        business: "Jasa Laundry Kiloan",
        testimonial: "Saya kira AI bakal kaku bahasanya, ternyata luwes banget kayak admin sosmed beneran. Hemat biaya banget!",
        avatar: "J"
    },
    {
        name: "Dewi",
        business: "Skincare Herbal",
        testimonial: "Fitur visual brief-nya keren! Jadi gak bingung lagi mau foto produk kayak gimana. Tim saya jadi lebih produktif.",
        avatar: "D"
    },
    {
        name: "Agus",
        business: "Bengkel Motor Klasik",
        testimonial: "Bisa pilih gaya bahasa itu yang paling saya suka. Mau ngomong ke anak motor, bisa 'gaul'. Mau promo serius, bisa 'profesional'.",
        avatar: "A"
    },
    {
        name: "Lia",
        business: "Katering Harian",
        testimonial: "Hemat waktu parah! Dulu bisa berjam-jam cuma buat 1 postingan, sekarang 5 menit juga kelar. Bisa fokus ngurusin dapur.",
        avatar: "L"
    },
    {
        name: "Eko",
        business: "Toko Mainan Anak",
        testimonial: "Awalnya coba yang gratisan, langsung ketagihan dan upgrade. Worth it banget dibanding hire orang.",
        avatar: "E"
    },
    {
        name: "Putri",
        business: "Aksesoris Handmade",
        testimonial: "Konten jadi lebih variatif, gak cuma jualan doang. Ada ide buat cerita, tips, macem-macem. Follower jadi lebih suka.",
        avatar: "P"
    },
    {
        name: "Hadi",
        business: "Barber Shop",
        testimonial: "Gak perlu lagi bayar mahal buat agensi. Hasilnya top, biayanya pas buat kantong UMKM. Recommended!",
        avatar: "H"
    },
];

export function SocialProof() {
  return (
    <section id="social-proof" className="py-16 bg-muted/30">
      <div className="container">
        <div className="flex flex-col items-center justify-center gap-8 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold font-headline max-w-2xl">
              Membantu Masalah Ide Konten UMKM di Indonesia
            </h2>
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full max-w-xs sm:max-w-xl md:max-w-3xl lg:max-w-5xl"
            >
              <CarouselContent>
                {testimonials.map((item, index) => (
                  <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1">
                      <Card>
                        <CardContent className="flex flex-col items-start gap-4 p-6 text-left h-full">
                            <p className="text-muted-foreground flex-grow">"{item.testimonial}"</p>
                            <div className="flex items-center gap-3">
                                <Avatar>
                                    <AvatarImage src={`https://picsum.photos/seed/${item.name}/40/40`} data-ai-hint="user avatar" />
                                    <AvatarFallback>{item.avatar}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold">{item.name}</p>
                                    <p className="text-sm text-muted-foreground">{item.business}</p>
                                </div>
                            </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex" />
              <CarouselNext className="hidden md:flex" />
            </Carousel>
        </div>
      </div>
    </section>
  );
}
