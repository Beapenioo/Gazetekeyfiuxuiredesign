import { useState, useMemo } from 'react';
import { Search, Sparkles } from 'lucide-react';
import { Category, Article } from '../App';
import { NewsCard } from './NewsCard';
import { mockArticles } from '../data/mockArticles';

interface HomeScreenProps {
  selectedInterests: Category[];
  onArticleClick: (article: Article) => void;
}

export function HomeScreen({ selectedInterests, onArticleClick }: HomeScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArticles = useMemo(() => {
    let articles = mockArticles.filter(article => 
      selectedInterests.includes(article.category)
    );

    if (searchQuery.trim()) {
      articles = articles.filter(article =>
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return articles;
  }, [selectedInterests, searchQuery]);

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header Section */}
      <div className="bg-gray-900 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-white text-3xl mb-2">Your Personalized Feed</h2>
              <p className="text-gray-400">
                {filteredArticles.length} articles from your selected topics
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative max-w-2xl">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-500" />
            <input
              type="text"
              placeholder="Search news..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-950 text-white rounded-xl py-4 pl-14 pr-6 border border-gray-800 focus:border-purple-500 focus:outline-none transition-colors text-lg"
            />
          </div>
        </div>
      </div>

      {/* News Feed */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <NewsCard
                key={article.id}
                article={article}
                onClick={() => onArticleClick(article)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 text-gray-500">
            <p className="text-xl">No articles found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}