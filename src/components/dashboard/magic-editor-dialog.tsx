"use client";

import React, { useState } from 'react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { CopyButton } from '@/components/copy-to-clipboard';
import { LoadingSpinner } from '@/components/icons';
import { generateSocialMediaCaptions } from '@/ai/flows/generate-social-media-captions';
import { suggestTrendingTopics } from '@/ai/flows/suggest-trending-topics';
import { generateVisualBrief } from '@/ai/flows/generate-visual-briefs';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from 'lucide-react';

type BrandInfo = {
  brandName: string;
  businessType: string;
  productDescription: string;
};

type CalendarDay = {
  day: number;
  contentIdea: string;
};

interface MagicEditorDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  dayData: CalendarDay;
  brandInfo: BrandInfo;
}

const CaptionStyleSchema = z.object({
  writingStyle: z.enum(['Gaul', 'Profesional', 'Soft Sell']),
});

export function MagicEditorDialog({ isOpen, onOpenChange, dayData, brandInfo }: MagicEditorDialogProps) {
  const [caption, setCaption] = useState('');
  const [isGeneratingCaption, setIsGeneratingCaption] = useState(false);
  
  const [trends, setTrends] = useState<{ topics: string[], hashtags: string[] }>({ topics: [], hashtags: [] });
  const [isGeneratingTrends, setIsGeneratingTrends] = useState(false);
  
  const [visuals, setVisuals] = useState<string[]>([]);
  const [isGeneratingVisuals, setIsGeneratingVisuals] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof CaptionStyleSchema>>({
    resolver: zodResolver(CaptionStyleSchema),
    defaultValues: { writingStyle: 'Profesional' },
  });

  const handleGenerateCaption = async (data: z.infer<typeof CaptionStyleSchema>) => {
    setIsGeneratingCaption(true);
    setIsGeneratingVisuals(true);
    setError(null);
    setCaption('');
    setVisuals([]);
    try {
      const result = await generateSocialMediaCaptions({
        ...brandInfo,
        topic: dayData.contentIdea,
        writingStyle: data.writingStyle,
      });
      setCaption(result.caption);
      
      const visualResult = await generateVisualBrief({ caption: result.caption });
      setVisuals(visualResult.imageIdeas);
    } catch (e) {
      console.error(e);
      setError('Gagal membuat konten. Model AI sedang kelebihan beban. Silakan coba lagi beberapa saat.');
    } finally {
        setIsGeneratingCaption(false);
        setIsGeneratingVisuals(false);
    }
  };
  
  const handleGenerateTrends = async () => {
    setIsGeneratingTrends(true);
    setError(null);
    setTrends({ topics: [], hashtags: [] });
    try {
      const result = await suggestTrendingTopics(brandInfo);
      setTrends({ topics: result.trendingTopics, hashtags: result.suggestedHashtags });
    } catch(e) {
        console.error(e);
        setError('Gagal mencari tren. Model AI sedang kelebihan beban. Silakan coba lagi beberapa saat.');
    } finally {
        setIsGeneratingTrends(false);
    }
  }

  React.useEffect(() => {
    if (isOpen) {
        // Reset states when opening
        setCaption('');
        setTrends({ topics: [], hashtags: [] });
        setVisuals([]);
        setError(null);
    }
  }, [isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Magic Editor - Hari ke-{dayData.day}</DialogTitle>
          <DialogDescription>
            <strong>Ide Konten:</strong> {dayData.contentIdea}
          </DialogDescription>
        </DialogHeader>

        {error && (
            <Alert variant="destructive">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Terjadi Kesalahan</AlertTitle>
                <AlertDescription>
                    {error}
                </AlertDescription>
            </Alert>
        )}

        <div className="grid md:grid-cols-2 gap-6 overflow-y-auto pr-4 flex-grow">
          {/* Left Column */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">✨ Magic Caption</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(handleGenerateCaption)} className="flex items-end gap-2">
                    <FormField
                      control={form.control}
                      name="writingStyle"
                      render={({ field }) => (
                        <FormItem className="flex-grow">
                          <FormLabel>Gaya Bahasa</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Pilih gaya bahasa" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Gaul">Gaul</SelectItem>
                              <SelectItem value="Profesional">Profesional</SelectItem>
                              <SelectItem value="Soft Sell">Soft Sell</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormItem>
                      )}
                    />
                    <Button type="submit" disabled={isGeneratingCaption || isGeneratingVisuals}>
                      {(isGeneratingCaption || isGeneratingVisuals) && <LoadingSpinner className="mr-2 h-4 w-4 animate-spin" />}
                      Buat
                    </Button>
                  </form>
                </Form>
                {(isGeneratingCaption || caption) && (
                  <div className="pt-4 space-y-2">
                    <Separator />
                    <p className="text-sm font-medium">Hasil Caption:</p>
                    {isGeneratingCaption ? (
                      <div className="space-y-2">
                        <div className="w-full h-4 bg-muted rounded animate-pulse" />
                        <div className="w-5/6 h-4 bg-muted rounded animate-pulse" />
                        <div className="w-full h-4 bg-muted rounded animate-pulse" />
                      </div>
                    ) : (
                      caption && <div className="text-sm bg-muted p-3 rounded-md relative group">
                        <p className="text-muted-foreground whitespace-pre-wrap">{caption}</p>
                        <CopyButton textToCopy={caption} className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">📸 Visual Brief</CardTitle>
                </CardHeader>
                <CardContent>
                    {isGeneratingVisuals ? (
                        <div className="space-y-2">
                            <div className="w-full h-4 bg-muted rounded animate-pulse" />
                            <div className="w-5/6 h-4 bg-muted rounded animate-pulse" />
                        </div>
                    ) : visuals.length > 0 ? (
                        <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside">
                            {visuals.map((idea, i) => <li key={i}>{idea}</li>)}
                        </ul>
                    ) : (
                        <p className="text-sm text-muted-foreground">Buat caption terlebih dahulu untuk mendapatkan ide visual.</p>
                    )}
                </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">📈 Trend Hijacker</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Button onClick={handleGenerateTrends} disabled={isGeneratingTrends} variant="outline" className="w-full">
                        {isGeneratingTrends && <LoadingSpinner className="mr-2 h-4 w-4 animate-spin" />}
                        Cari Topik & Hashtag Trending
                    </Button>
                    {(isGeneratingTrends || trends.topics.length > 0) && (
                        <div className="pt-4 space-y-4">
                            <Separator />
                            <div>
                                <h4 className="text-sm font-medium mb-2">Topik Trending</h4>
                                {isGeneratingTrends ? (
                                    <div className="space-y-2">
                                        <div className="w-full h-4 bg-muted rounded animate-pulse" />
                                        <div className="w-5/6 h-4 bg-muted rounded animate-pulse" />
                                    </div>
                                ) : (
                                    <div className="flex flex-wrap gap-2">
                                        {trends.topics.map(topic => <Badge key={topic} variant="secondary">{topic}</Badge>)}
                                    </div>
                                )}
                            </div>
                            <div>
                                <h4 className="text-sm font-medium mb-2">Saran Hashtag</h4>
                                {isGeneratingTrends ? (
                                     <div className="space-y-2">
                                        <div className="w-full h-4 bg-muted rounded animate-pulse" />
                                        <div className="w-5/6 h-4 bg-muted rounded animate-pulse" />
                                    </div>
                                ) : (
                                    <div className="flex flex-wrap gap-2">
                                        {trends.hashtags.map(tag => (
                                            <div key={tag} className="relative group/tag">
                                                <Badge variant="outline">{tag}</Badge>
                                                <CopyButton textToCopy={tag} className="absolute -top-1 -right-1 opacity-0 group-hover/tag:opacity-100 transition-opacity" size="sm" variant="ghost" />
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

    