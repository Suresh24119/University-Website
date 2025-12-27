import { useEffect, useState } from "react";
import { useRoute, useLocation } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, ArrowLeft, Tag, Share2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface NewsItem {
  _id: string;
  title: string;
  slug: string;
  summary?: string;
  content: string;
  cover_image_url?: string;
  published_at: string;
  tags: string[];
}

export default function NewsDetailPage() {
  const [, params] = useRoute("/news/:slug");
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [news, setNews] = useState<NewsItem | null>(null);
  const [relatedNews, setRelatedNews] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (params?.slug) {
      fetchNews(params.slug);
    }
  }, [params?.slug]);

  const fetchNews = async (slug: string) => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/news/slug/${slug}`);
      if (!response.ok) throw new Error("News not found");

      const data = await response.json();
      setNews(data);

      // Fetch related news by tags
      if (data.tags.length > 0) {
        fetchRelatedNews(data.tags[0], data._id);
      }
    } catch (error) {
      console.error("Failed to load news:", error);
      toast({
        title: "Error",
        description: "Failed to load news article",
        variant: "destructive",
      });
      setLocation("/news");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchRelatedNews = async (tag: string, excludeId: string) => {
    try {
      const response = await fetch(`/api/news?tag=${tag}&pageSize=3`);
      if (!response.ok) return;

      const data = await response.json();
      setRelatedNews(data.items.filter((item: NewsItem) => item._id !== excludeId));
    } catch (error) {
      console.error("Failed to load related news:", error);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: news?.title,
        text: news?.summary,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copied!",
        description: "Article link copied to clipboard",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <Navigation />
        <main className="flex-1 container mx-auto px-4 py-8 mt-20">
          <div className="text-center py-16">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-slate-600">Loading article...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!news) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Navigation />

      <main className="flex-1 container mx-auto px-4 py-8 mt-20">
        {/* Back Button */}
        <Button
          variant="ghost"
          className="mb-6"
          onClick={() => setLocation("/news")}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to News
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden">
              {news.cover_image_url && (
                <div className="h-96 overflow-hidden">
                  <img
                    src={news.cover_image_url}
                    alt={news.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <CardContent className="p-8">
                {/* Meta */}
                <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {new Date(news.published_at).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleShare}
                  >
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                </div>

                {/* Title */}
                <h1 className="text-4xl font-bold text-slate-900 mb-4">
                  {news.title}
                </h1>

                {/* Summary */}
                {news.summary && (
                  <p className="text-xl text-slate-600 mb-6 leading-relaxed">
                    {news.summary}
                  </p>
                )}

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {news.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      <Tag className="h-3 w-3 mr-1" />
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Content */}
                <div
                  className="prose prose-lg max-w-none"
                  dangerouslySetInnerHTML={{ __html: news.content }}
                />
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Related News */}
            {relatedNews.length > 0 && (
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    Related Articles
                  </h3>
                  <div className="space-y-4">
                    {relatedNews.map((item) => (
                      <div
                        key={item._id}
                        className="cursor-pointer group"
                        onClick={() => setLocation(`/news/${item.slug}`)}
                      >
                        {item.cover_image_url && (
                          <div className="h-32 overflow-hidden rounded-lg mb-2">
                            <img
                              src={item.cover_image_url}
                              alt={item.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                          </div>
                        )}
                        <h4 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                          {item.title}
                        </h4>
                        <p className="text-sm text-slate-500 mt-1">
                          {new Date(item.published_at).toLocaleDateString()}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Tags Cloud */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  Topics
                </h3>
                <div className="flex flex-wrap gap-2">
                  {news.tags.map((tag) => (
                    <Button
                      key={tag}
                      variant="outline"
                      size="sm"
                      onClick={() => setLocation(`/news?tag=${tag}`)}
                    >
                      {tag}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
