import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  ArrowLeft, 
  Heart, 
  MessageCircle, 
  Share, 
  AlertTriangle,
  Clock,
  TrendingUp,
  BookOpen
} from 'lucide-react';

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  category: 'alert' | 'awareness' | 'news' | 'tips';
  timestamp: string;
  imageUrl?: string;
  likes: number;
  comments: number;
  isUrgent?: boolean;
}

export function NewsFeed() {
  const newsItems: NewsItem[] = [
    {
      id: '1',
      title: 'Kids on Drugs: Community Awareness Initiative',
      summary: 'Learn about the warning signs and how to protect our youth from substance abuse.',
      category: 'awareness',
      timestamp: '2 hours ago',
      imageUrl: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=200&fit=crop',
      likes: 24,
      comments: 8,
      isUrgent: true
    },
    {
      id: '2',
      title: 'Safety Tips for Walking at Night',
      summary: 'Essential safety guidelines for pedestrians during evening and night hours.',
      category: 'tips',
      timestamp: '4 hours ago',
      imageUrl: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=400&h=200&fit=crop',
      likes: 18,
      comments: 5
    },
    {
      id: '3',
      title: 'Local Crime Statistics Update',
      summary: 'Monthly crime report shows 15% decrease in local incidents thanks to community vigilance.',
      category: 'news',
      timestamp: '6 hours ago',
      likes: 32,
      comments: 12
    },
    {
      id: '4',
      title: 'Emergency Contact List Updated',
      summary: 'New emergency services and mental health hotlines added to local directory.',
      category: 'alert',
      timestamp: '1 day ago',
      likes: 45,
      comments: 7
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'alert': return 'bg-red-100 text-red-800';
      case 'awareness': return 'bg-blue-100 text-blue-800';
      case 'news': return 'bg-green-100 text-green-800';
      case 'tips': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'alert': return AlertTriangle;
      case 'awareness': return BookOpen;
      case 'news': return TrendingUp;
      case 'tips': return BookOpen;
      default: return BookOpen;
    }
  };

  return (
    <div className="w-full h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 py-4 border-b flex items-center gap-3">
        <Button variant="ghost" size="icon">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h2 className="font-semibold text-gray-900">Safety News</h2>
          <p className="text-sm text-gray-500">Community updates & awareness</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white px-4 py-3 border-b">
        <div className="flex gap-2 overflow-x-auto">
          {['All', 'Alerts', 'Awareness', 'News', 'Tips'].map((tab) => (
            <Button
              key={tab}
              variant={tab === 'All' ? 'default' : 'outline'}
              size="sm"
              className="whitespace-nowrap"
            >
              {tab}
            </Button>
          ))}
        </div>
      </div>

      {/* News Feed */}
      <div className="p-4 space-y-4 overflow-y-auto">
        {newsItems.map((item) => {
          const CategoryIcon = getCategoryIcon(item.category);
          return (
            <Card key={item.id} className="overflow-hidden hover:shadow-md transition-shadow">
              {/* Urgent Banner */}
              {item.isUrgent && (
                <div className="bg-red-500 text-white px-4 py-2 text-sm font-medium flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Community Alert
                </div>
              )}

              {/* Image */}
              {item.imageUrl && (
                <div className="aspect-video w-full overflow-hidden">
                  <ImageWithFallback
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Content */}
              <div className="p-4 space-y-3">
                <div className="flex items-start gap-3">
                  <Badge className={`${getCategoryColor(item.category)} flex items-center gap-1`}>
                    <CategoryIcon className="w-3 h-3" />
                    {item.category}
                  </Badge>
                  <div className="flex items-center gap-1 text-sm text-gray-500 ml-auto">
                    <Clock className="w-3 h-3" />
                    {item.timestamp}
                  </div>
                </div>

                <h3 className="font-semibold text-gray-900 line-clamp-2">{item.title}</h3>
                <p className="text-sm text-gray-600 line-clamp-3">{item.summary}</p>

                {/* Engagement */}
                <div className="flex items-center justify-between pt-3 border-t">
                  <div className="flex items-center gap-4">
                    <Button variant="ghost" size="sm" className="text-gray-600 hover:text-red-600">
                      <Heart className="w-4 h-4 mr-1" />
                      {item.likes}
                    </Button>
                    <Button variant="ghost" size="sm" className="text-gray-600 hover:text-blue-600">
                      <MessageCircle className="w-4 h-4 mr-1" />
                      {item.comments}
                    </Button>
                  </div>
                  <Button variant="ghost" size="sm" className="text-gray-600">
                    <Share className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}

        {/* Load More */}
        <Card className="p-6 text-center">
          <Button variant="outline" className="w-full">
            Load More Articles
          </Button>
        </Card>
      </div>
    </div>
  );
}