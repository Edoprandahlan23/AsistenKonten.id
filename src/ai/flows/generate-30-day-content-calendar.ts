'use server';

/**
 * @fileOverview Generates a 30-day content calendar with daily content ideas.
 *
 * - generate30DayContentCalendar - A function that generates a 30-day content calendar.
 * - Generate30DayContentCalendarInput - The input type for the generate30DayContentCalendar function.
 * - Generate30DayContentCalendarOutput - The return type for the generate30DayContentCalendar function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const Generate30DayContentCalendarInputSchema = z.object({
  brandName: z.string().describe('The name of the brand.'),
  businessType: z.string().describe('The type of business.'),
  productDescription: z.string().describe('A short description of the product.'),
});
export type Generate30DayContentCalendarInput = z.infer<typeof Generate30DayContentCalendarInputSchema>;

const Generate30DayContentCalendarOutputSchema = z.object({
  calendar: z.array(
    z.object({
      day: z.number().describe('The day of the month.'),
      contentIdea: z.string().describe('A content idea for the day.'),
      fitsCalendar: z.boolean().describe('Whether or not the content idea fits the calendar box.'),
    })
  ).describe('A 30-day content calendar with daily content ideas.'),
});
export type Generate30DayContentCalendarOutput = z.infer<typeof Generate30DayContentCalendarOutputSchema>;

const generate30DayContentCalendarPrompt = ai.definePrompt({
  name: 'generate30DayContentCalendarPrompt',
  input: {schema: Generate30DayContentCalendarInputSchema},
  output: {schema: Generate30DayContentCalendarOutputSchema},
  prompt: `You are a social media content expert. Your task is to generate content in Indonesian.

  You will generate a 30-day content calendar with daily content ideas based on the brand name, business type, and product description provided. Make sure all content ideas are in Indonesian.

  Brand Name: {{{brandName}}}
  Business Type: {{{businessType}}}
  Product Description: {{{productDescription}}}

  The content calendar should be an array of 30 days, with a content idea for each day. Each object in the array should contain the day of the month, the content idea, and a boolean value stating whether the idea fits the calendar box or not.

  Example:
  [
    {
      "day": 1,
      "contentIdea": "Post a photo of your product in use.",
      "fitsCalendar": true
    },
    {
      "day": 2,
      "contentIdea": "Share a customer testimonial.",
      "fitsCalendar": true
    },
    ...
  ]
  `,
});

const generate30DayContentCalendarFlow = ai.defineFlow(
  {
    name: 'generate30DayContentCalendarFlow',
    inputSchema: Generate30DayContentCalendarInputSchema,
    outputSchema: Generate30DayContentCalendarOutputSchema,
  },
  async input => {
    const {output} = await generate30DayContentCalendarPrompt(input);
    return output!;
  }
);

export async function generate30DayContentCalendar(input: Generate30DayContentCalendarInput): Promise<Generate30DayContentCalendarOutput> {
  return generate30DayContentCalendarFlow(input);
}
