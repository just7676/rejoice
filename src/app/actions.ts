
'use server';

import { recommendContent, type RecommendContentOutput } from '@/ai/flows/recommend-content';

export async function getRecommendations(userInput: string): Promise<{ data: RecommendContentOutput | null; error: string | null }> {
  if (!userInput) {
    return { data: null, error: 'Please describe your feelings.' };
  }

  try {
    const results = await recommendContent({ userInput });
    if (!results || !results.songs || !results.films || !results.bibleVerses) {
        return { data: null, error: 'Could not get complete recommendations. Please try again.' };
    }
    return { data: results, error: null };
  } catch (e) {
    console.error(e);
    return { data: null, error: 'An unexpected error occurred while generating recommendations. Please try again later.' };
  }
}
