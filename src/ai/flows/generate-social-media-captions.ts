'use server';
/**
 * @fileOverview A social media caption generator AI agent.
 *
 * - generateSocialMediaCaptions - A function that generates social media captions.
 * - GenerateSocialMediaCaptionsInput - The input type for the generateSocialMediaCaptions function.
 * - GenerateSocialMediaCaptionsOutput - The return type for the generateSocialMediaCaptions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSocialMediaCaptionsInputSchema = z.object({
  brandName: z.string().describe('The name of the brand.'),
  businessType: z.string().describe('The type of business.'),
  productDescription: z.string().describe('A short description of the product.'),
  writingStyle: z.enum(['Gaul', 'Profesional', 'Soft Sell']).describe('The writing style for the caption.'),
  topic: z.string().describe('The topic of the social media post.'),
});
export type GenerateSocialMediaCaptionsInput = z.infer<typeof GenerateSocialMediaCaptionsInputSchema>;

const GenerateSocialMediaCaptionsOutputSchema = z.object({
  caption: z.string().describe('The generated social media caption.'),
});
export type GenerateSocialMediaCaptionsOutput = z.infer<typeof GenerateSocialMediaCaptionsOutputSchema>;

export async function generateSocialMediaCaptions(input: GenerateSocialMediaCaptionsInput): Promise<GenerateSocialMediaCaptionsOutput> {
  return generateSocialMediaCaptionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSocialMediaCaptionsPrompt',
  input: {schema: GenerateSocialMediaCaptionsInputSchema},
  output: {schema: GenerateSocialMediaCaptionsOutputSchema},
  prompt: `You are a social media expert. You will generate a social media caption in Indonesian based on the following information:

Brand Name: {{{brandName}}}
Business Type: {{{businessType}}}
Product Description: {{{productDescription}}}
Writing Style: {{{writingStyle}}}
Topic: {{{topic}}}

Generate a caption that is appropriate for the brand, business, and writing style. The caption must be in Indonesian.`, 
});

const generateSocialMediaCaptionsFlow = ai.defineFlow(
  {
    name: 'generateSocialMediaCaptionsFlow',
    inputSchema: GenerateSocialMediaCaptionsInputSchema,
    outputSchema: GenerateSocialMediaCaptionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
