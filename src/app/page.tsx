
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Music, Film, BookOpen, Loader2, AlertTriangle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { getRecommendations } from '@/app/actions';
import type { RecommendContentOutput } from '@/ai/flows/recommend-content';
import { LoadingSkeleton } from '@/components/loading-skeleton';
import { RecommendationCard } from '@/components/recommendation-card';

const formSchema = z.object({
  feelings: z.string()
    .min(10, { message: 'Veuillez en dire un peu plus sur ce que vous ressentez.' })
    .max(500, { message: 'Veuillez garder votre message en dessous de 500 caractères.' }),
});

export default function Home() {
  const [recommendations, setRecommendations] = useState<RecommendContentOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      feelings: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setRecommendations(null);

    const result = await getRecommendations(values.feelings);

    if (result.error) {
      setError(result.error);
    } else {
      setRecommendations(result.data);
    }
    setIsLoading(false);
  }

  return (
    <main className="flex flex-col items-center min-h-screen p-4 sm:p-8 md:p-12 font-body">
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center text-center space-y-8">
        <header className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary-foreground bg-primary/90 px-6 py-2 rounded-lg shadow-lg">Réjouis-toi</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Vous vous sentez d'une certaine manière ? Partagez vos pensées, et laissez-nous illuminer votre journée avec des recommandations personnalisées.
          </p>
        </header>

        <Card className="w-full max-w-2xl shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Comment vous sentez-vous aujourd'hui ?</CardTitle>
            <CardDescription>Décrivez votre humeur actuelle ou ce qui vous préoccupe.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="feelings"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Textarea
                          placeholder="Par exemple : 'Je me sens un peu seul aujourd'hui' ou 'Je suis enthousiasmé par un nouveau projet !'"
                          className="resize-none"
                          rows={4}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {isLoading ? 'Recherche de recommandations...' : 'Obtenir des recommandations'}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <div className="w-full max-w-6xl pt-8">
            {isLoading && <LoadingSkeleton />}

            {error && (
              <Alert variant="destructive" className="w-full max-w-2xl mx-auto">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Erreur</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {recommendations && (
              <section className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in-0 slide-in-from-bottom-10 duration-700">
                <RecommendationCard icon={Music} title="Chansons" items={recommendations.songs} />
                <RecommendationCard icon={Film} title="Films" items={recommendations.films} />
                <RecommendationCard icon={BookOpen} title="Versets bibliques" items={recommendations.bibleVerses} />
              </section>
            )}
        </div>
      </div>
    </main>
  );
}
