'use server';

/**
 * @fileOverview A flow for suggesting trending topics and hashtags relevant to a business.
 *
 * - suggestTrendingTopics - A function that suggests trending topics and hashtags.
 * - SuggestTrendingTopicsInput - The input type for the suggestTrendingTopics function.
 * - SuggestTrendingTopicsOutput - The return type for the suggestTrendingTopics function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTrendingTopicsInputSchema = z.object({
  businessType: z.string().describe('The type of business, e.g., "coffee shop", "clothing store".'),
  productDescription: z.string().describe('A short description of the products or services offered.'),
});
export type SuggestTrendingTopicsInput = z.infer<typeof SuggestTrendingTopicsInputSchema>;

const SuggestTrendingTopicsOutputSchema = z.object({
  trendingTopics: z.array(z.string()).describe('A list of trending topics relevant to the business.'),
  suggestedHashtags: z.array(z.string()).describe('A list of suggested hashtags to increase content visibility.'),
});
export type SuggestTrendingTopicsOutput = z.infer<typeof SuggestTrendingTopicsOutputSchema>;

export async function suggestTrendingTopics(input: SuggestTrendingTopicsInput): Promise<SuggestTrendingTopicsOutput> {
  return suggestTrendingTopicsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTrendingTopicsPrompt',
  input: {schema: SuggestTrendingTopicsInputSchema},
  output: {schema: SuggestTrendingTopicsOutputSchema},
  prompt: `You are a social media expert for Indonesian UMKM businesses. Your goal is to suggest trending topics and hashtags that are relevant to the business, so they can increase content visibility and engagement. All output must be in Indonesian.

  Business Type: {{{businessType}}}
  Product Description: {{{productDescription}}}

  Suggest 5 trending topics and 5 relevant hashtags in Indonesian:
  Format your output as JSON:
  {
    "trendingTopics": ["topic1", "topic2", "topic3", "topic4", "topic5"],
    "suggestedHashtags": ["#hashtag1", "#hashtag2", "#hashtag3", "#hashtag4", "#hashtag5"]
  }
  `,
});

const suggestTrendingTopicsFlow = ai.defineFlow(
  {
    name: 'suggestTrendingTopicsFlow',
    inputSchema: SuggestTrendingTopicsInputSchema,
    outputSchema: SuggestTrendingTopicsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
