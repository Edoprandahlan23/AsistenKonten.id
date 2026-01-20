"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { generate30DayContentCalendar, type Generate30DayContentCalendarOutput } from '@/ai/flows/generate-30-day-content-calendar';
import { MagicEditorDialog } from '@/components/dashboard/magic-editor-dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { LoadingSpinner } from '@/components/icons';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from 'lucide-react';


const BrandInfoSchema = z.object({
  brandName: z.string().min(2, { message: "Nama brand minimal 2 karakter." }),
  businessType: z.string().min(3, { message: "Jenis bisnis minimal 3 karakter." }),
  productDescription: z.string().min(10, { message: "Deskripsi produk minimal 10 karakter." }),
});

type BrandInfo = z.infer<typeof BrandInfoSchema>;
type CalendarData = Generate30DayContentCalendarOutput['calendar'];
type CalendarDay = CalendarData[0];


function ContentCalendar({ data, onDayClick, isLoading }: { data: CalendarData, onDayClick: (day: CalendarDay) => void, isLoading: boolean }) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {Array.from({ length: 30 }).map((_, i) => (
          <Skeleton key={i} className="h-32 rounded-lg" />
        ))}
      </div>
    );
  }
  
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
      {data.map((day) => (
        <button key={day.day} onClick={() => onDayClick(day)} className="text-left">
          <Card className="h-full hover:border-primary transition-colors hover:shadow-lg">
            <CardHeader className='p-4'>
              <CardTitle className="text-sm font-bold">Hari ke-{day.day}</CardTitle>
            </CardHeader>
            <CardContent className='p-4 pt-0'>
              <p className="text-xs text-muted-foreground line-clamp-3">{day.contentIdea}</p>
            </CardContent>
          </Card>
        </button>
      ))}
    </div>
  );
}


export default function DashboardPage() {
  const [brandInfo, setBrandInfo] = useState<BrandInfo | null>(null);
  const [calendarData, setCalendarData] = useState<CalendarData>([]);
  const [isLoadingCalendar, setIsLoadingCalendar] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [selectedDay, setSelectedDay] = useState<CalendarDay | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  const form = useForm<BrandInfo>({
    resolver: zodResolver(BrandInfoSchema),
    defaultValues: { brandName: '', businessType: '', productDescription: '' },
  });

  const onSubmit = async (data: BrandInfo) => {
    setIsLoadingCalendar(true);
    setError(null);
    setBrandInfo(data);
    try {
      const result = await generate30DayContentCalendar(data);
      setCalendarData(result.calendar);
    } catch (e) {
      setError('Gagal membuat kalender konten. Model AI sepertinya sedang sibuk. Silakan coba lagi beberapa saat.');
      setCalendarData([]);
      console.error(e);
    } finally {
      setIsLoadingCalendar(false);
    }
  };

  const handleDayClick = (day: CalendarDay) => {
    setSelectedDay(day);
    setIsEditorOpen(true);
  };
  
  return (
    <div className="space-y-8 pb-8">
      <Card>
        <CardHeader>
          <CardTitle>Informasi Bisnis Anda</CardTitle>
          <CardDescription>Ceritakan tentang bisnis Anda agar AI bisa membuat konten yang relevan.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="brandName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nama Brand</FormLabel>
                      <FormControl>
                        <Input placeholder="Contoh: Kopi Senja" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="businessType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Jenis Bisnis</FormLabel>
                      <FormControl>
                        <Input placeholder="Contoh: Kedai Kopi" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="productDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Deskripsi Singkat Produk/Jasa</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Contoh: Menjual aneka kopi dan makanan ringan untuk teman santai." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoadingCalendar} className="bg-primary hover:bg-primary/90">
                {isLoadingCalendar && <LoadingSpinner className="mr-2 h-4 w-4 animate-spin" />}
                Buat Kalender Konten 30 Hari
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {error && (
        <Alert variant="destructive">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
                {error}
            </AlertDescription>
        </Alert>
      )}

      { (isLoadingCalendar || calendarData.length > 0) &&
        <Card>
          <CardHeader>
            <CardTitle>Kalender Konten 30 Hari</CardTitle>
            <CardDescription>Klik pada salah satu hari untuk membuat caption dengan AI.</CardDescription>
          </CardHeader>
          <CardContent>
            <ContentCalendar data={calendarData} onDayClick={handleDayClick} isLoading={isLoadingCalendar}/>
          </CardContent>
        </Card>
      }

      {selectedDay && brandInfo && (
        <MagicEditorDialog
          isOpen={isEditorOpen}
          onOpenChange={setIsEditorOpen}
          dayData={selectedDay}
          brandInfo={brandInfo}
        />
      )}
    </div>
  );
}
