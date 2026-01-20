'use server';

/**
 * @fileOverview Generates visual briefs based on text captions.
 *
 * - generateVisualBrief - A function that generates image ideas based on text captions.
 * - GenerateVisualBriefInput - The input type for the generateVisualBrief function.
 * - GenerateVisualBriefOutput - The return type for the generateVisualBrief function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateVisualBriefInputSchema = z.object({
  caption: z.string().describe('The text caption to generate image ideas for.'),
});
export type GenerateVisualBriefInput = z.infer<typeof GenerateVisualBriefInputSchema>;

const GenerateVisualBriefOutputSchema = z.object({
  imageIdeas: z.array(z.string()).describe('An array of image ideas based on the caption.'),
});
export type GenerateVisualBriefOutput = z.infer<typeof GenerateVisualBriefOutputSchema>;

export async function generateVisualBrief(input: GenerateVisualBriefInput): Promise<GenerateVisualBriefOutput> {
  return generateVisualBriefFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateVisualBriefPrompt',
  input: {schema: GenerateVisualBriefInputSchema},
  output: {schema: GenerateVisualBriefOutputSchema},
  prompt: `You are a social media marketing expert. Generate 3 image ideas in Indonesian based on the following text caption:\n\n{{caption}}\n\nFormat your response as a JSON array of strings.`, 
});

const generateVisualBriefFlow = ai.defineFlow(
  {
    name: 'generateVisualBriefFlow',
    inputSchema: GenerateVisualBriefInputSchema,
    outputSchema: GenerateVisualBriefOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
