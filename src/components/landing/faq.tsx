import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
    {
        question: "Apakah kontennya bakal sama dengan orang lain?",
        answer: "Tidak. AI kami dirancang untuk menghasilkan konten unik yang disesuaikan dengan identitas brand, produk, dan target audiens Anda. Setiap hasil generate akan berbeda."
    },
    {
        question: "Apakah bisa untuk semua jenis bisnis?",
        answer: "Tentu saja! AsistenKonten.id bisa digunakan untuk berbagai macam industri, mulai dari kuliner (kopi, kue), fashion, jasa (laundry, bengkel), hingga produk digital. Cukup masukkan deskripsi bisnismu, dan AI akan beradaptasi."
    },
    {
        question: "Bagaimana jika saya tidak puas dengan caption yang dihasilkan?",
        answer: "Anda bisa generate ulang caption dengan gaya bahasa yang berbeda atau memberikan input topik yang lebih spesifik. Di paket Pro, Anda bisa generate caption tanpa batas sampai menemukan yang paling pas."
    },
    {
        question: "Apakah saya butuh keahlian teknis untuk menggunakan ini?",
        answer: "Sama sekali tidak. Platform kami sangat user-friendly. Jika Anda bisa mengisi formulir online, Anda pasti bisa menggunakan AsistenKonten.id. Hanya dalam 3 langkah mudah, konten Anda siap."
    }
];

export function Faq() {
  return (
    <section id="faq" className="container py-24 sm:py-32">
        <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 font-headline">
                Masih Ragu? Cek Pertanyaan Umum Ini
            </h2>
            <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                    <AccordionItem value={`item-${index}`} key={index}>
                        <AccordionTrigger>{faq.question}</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                        {faq.answer}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
    </section>
  );
}
