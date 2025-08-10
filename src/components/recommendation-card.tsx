
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";

interface RecommendationCardProps {
  icon: LucideIcon;
  title: string;
  items: string[];
}

export function RecommendationCard({ icon: Icon, title, items }: RecommendationCardProps) {
  return (
    <Card className="text-left shadow-md hover:shadow-xl transition-shadow duration-300 bg-card/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-2xl font-headline text-card-foreground">
          <Icon className="h-7 w-7 text-primary" />
          <span>{title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {items.map((item, index) => (
            <li key={index} className="flex items-start text-sm text-card-foreground/90">
                <span className="text-accent-foreground/70 mr-3 mt-1">&#x2728;</span>
                <span>{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
