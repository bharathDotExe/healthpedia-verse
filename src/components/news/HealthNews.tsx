
import { useState, useEffect } from "react";
import { Newspaper, Calendar, ChevronRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface NewsItem {
  id: number;
  title: string;
  summary: string;
  date: string;
  category: string;
  imageUrl?: string;
}

// Sample news data (in a real app, this would come from an API)
const sampleNews: NewsItem[] = [
  {
    id: 1,
    title: "New Research Shows Benefits of Mediterranean Diet",
    summary: "A recent study reveals that following a Mediterranean diet can significantly reduce the risk of heart disease and improve overall longevity.",
    date: "2025-04-10",
    category: "Nutrition",
    imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=300&h=200"
  },
  {
    id: 2,
    title: "COVID-19 Variant Update: What You Need to Know",
    summary: "Health authorities have issued new guidelines regarding the latest COVID-19 variants. Experts recommend staying vigilant with preventative measures.",
    date: "2025-04-14",
    category: "Infectious Disease",
    imageUrl: "https://images.unsplash.com/photo-1584118624012-df056829fbd0?auto=format&fit=crop&q=80&w=300&h=200"
  },
  {
    id: 3,
    title: "Mental Health Awareness Month: Breaking the Stigma",
    summary: "May is Mental Health Awareness Month. Learn about resources and initiatives aimed at destigmatizing mental health issues and promoting well-being.",
    date: "2025-04-15",
    category: "Mental Health"
  },
  {
    id: 4,
    title: "Exercise in Middle Age Linked to Better Brain Health",
    summary: "New findings suggest that regular exercise during middle age can lead to better cognitive function and reduced risk of dementia later in life.",
    date: "2025-04-12",
    category: "Fitness",
    imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=300&h=200"
  },
];

const HealthNews = () => {
  const [news, setNews] = useState<NewsItem[]>(sampleNews);
  const [visibleItems, setVisibleItems] = useState(3);

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const loadMore = () => {
    setVisibleItems(prev => Math.min(prev + 3, news.length));
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Newspaper className="h-6 w-6 text-medico-600" />
          <h2 className="text-2xl font-bold text-medico-800">Latest Health News</h2>
        </div>
        <Button 
          variant="ghost" 
          className="text-medico-600 hover:text-medico-700 hover:bg-medico-50"
          onClick={() => window.location.href = "/health-news"}
        >
          View All <ChevronRight className="ml-1 h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-4">
        {news.slice(0, visibleItems).map((item) => (
          <Card 
            key={item.id} 
            className="overflow-hidden hover:shadow-md transition-shadow group animate-fade-in"
          >
            <div className="flex flex-col md:flex-row">
              {item.imageUrl && (
                <div className="w-full md:w-1/4 h-48 md:h-auto">
                  <img 
                    src={item.imageUrl} 
                    alt={item.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className={`flex-1 p-6 ${!item.imageUrl ? 'w-full' : 'md:w-3/4'}`}>
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                  <span className="bg-medico-100 text-medico-700 px-2 py-0.5 rounded-full">
                    {item.category}
                  </span>
                  <div className="flex items-center">
                    <Calendar className="h-3 w-3 mr-1" />
                    {formatDate(item.date)}
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-medico-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-4">{item.summary}</p>
                <Button 
                  variant="link" 
                  className="p-0 h-auto text-medico-600 hover:text-medico-700 group-hover:translate-x-1 transition-transform"
                >
                  Read more <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {visibleItems < news.length && (
        <div className="text-center mt-8">
          <Button 
            variant="outline" 
            className="border-medico-200 text-medico-700 hover:bg-medico-50"
            onClick={loadMore}
          >
            Load More News <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
};

export default HealthNews;
