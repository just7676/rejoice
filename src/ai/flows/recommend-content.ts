
'use server';
/**
 * @fileOverview This file defines a Genkit flow for recommending songs, films, and Bible verses based on sentiment analysis of user input.
 *
 * - recommendContent - A function that accepts user input and returns content recommendations.
 * - RecommendContentInput - The input type for the recommendContent function.
 * - RecommendContentOutput - The return type for the recommendContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendContentInputSchema = z.object({
  userInput: z.string().describe('The user input describing their feelings.'),
});
export type RecommendContentInput = z.infer<typeof RecommendContentInputSchema>;

const RecommendContentOutputSchema = z.object({
  songs: z.array(z.string()).length(5).describe('A list of 5 recommended songs.'),
  films: z.array(z.string()).length(5).describe('A list of 5 recommended films.'),
  bibleVerses: z.array(z.string()).length(5).describe('A list of 5 recommended Bible verses.'),
});
export type RecommendContentOutput = z.infer<typeof RecommendContentOutputSchema>;

export async function recommendContent(input: RecommendContentInput): Promise<RecommendContentOutput> {
  return recommendContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendContentPrompt',
  input: {schema: RecommendContentInputSchema},
  output: {schema: RecommendContentOutputSchema},
  prompt: `En fonction des sentiments de l'utilisateur décrits ci-dessous, recommandez 5 chansons, 5 films et 5 versets bibliques qui correspondent à ces sentiments. La réponse doit être en français.

User Input: {{{userInput}}}

Format your response as a JSON object with the following keys:
- songs: A list of 5 song names.
- films: A list of 5 film names.
- bibleVerses: A list of 5 Bible verses.
`,
});

const recommendContentFlow = ai.defineFlow(
  {
    name: 'recommendContentFlow',
    inputSchema: RecommendContentInputSchema,
    outputSchema: RecommendContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
