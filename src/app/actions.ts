
'use server';

import { recommendContent, type RecommendContentOutput } from '@/ai/flows/recommend-content';

export async function getRecommendations(userInput: string): Promise<{ data: RecommendContentOutput | null; error: string | null }> {
  if (!userInput) {
    return { data: null, error: 'Veuillez décrire vos sentiments.' };
  }

  try {
    const results = await recommendContent({ userInput });
    if (!results || !results.songs || !results.films || !results.bibleVerses) {
        return { data: null, error: 'Impossible d\'obtenir des recommandations complètes. Veuillez réessayer.' };
    }
    return { data: results, error: null };
  } catch (e) {
    console.error(e);
    return { data: null, error: 'Une erreur inattendue s\'est produite lors de la génération des recommandations. Veuillez réessayer plus tard.' };
  }
}
