import { useState } from 'react';
import { Article, Category } from '../App';
import { NewsCard } from './NewsCard';
import { mockArticles } from '../data/mockArticles';

interface CategoriesScreenProps {
  onArticleClick: (article: Article) => void;
}

const CATEGORIES: { id: Category; label: string; emoji: string; color: string }[] = [
  { id: 'politics', label: 'Politics', emoji: '🏛️', color: 'bg-blue-500' },
  { id: 'sports', label: 'Sports', emoji: '⚽', color: 'bg-green-500' },
  { id: 'tech', label: 'Technology', emoji: '💻', color: 'bg-purple-500' },
  { id: 'business', label: 'Business', emoji: '💼', color: 'bg-yellow-500' },
  { id: 'world', label: 'World', emoji: '🌍', color: 'bg-cyan-500' },
  { id: 'health', label: 'Health', emoji: '🏥', color: 'bg-red-500' },
  { id: 'entertainment', label: 'Entertainment', emoji: '🎬', color: 'bg-pink-500' },
  { id: 'science', label: 'Science', emoji: '🔬', color: 'bg-indigo-500' },
];

export function CategoriesScreen({ onArticleClick }: CategoriesScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  const filteredArticles = selectedCategory
    ? mockArticles.filter(article => article.category === selectedCategory)
    : [];

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <div className="bg-gray-900 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h2 className="text-white text-3xl mb-2">
            {selectedCategory ? (
              <button
                onClick={() => setSelectedCategory(null)}
                className="text-purple-400 hover:text-purple-300 transition-colors flex items-center gap-2"
              >
                ← Back to Categories
              </button>
            ) : (
              'Categories'
            )}
          </h2>
          <p className="text-gray-400">
            {selectedCategory 
              ? `${filteredArticles.length} articles in ${selectedCategory}`
              : 'Browse news by topic'
            }
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {selectedCategory ? (
          // Show articles for selected category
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
          // Show category grid
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {CATEGORIES.map((category) => {
              const articleCount = mockArticles.filter(
                article => article.category === category.id
              ).length;

              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className="group relative h-48 rounded-2xl overflow-hidden bg-gray-900 border border-gray-800 hover:border-purple-500/50 transition-all duration-200"
                >
                  <div className={`absolute inset-0 ${category.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
                  
                  <div className="relative h-full flex flex-col items-center justify-center gap-3 p-6">
                    <span className="text-6xl">{category.emoji}</span>
                    <span className="text-white text-xl">{category.label}</span>
                    <span className="text-gray-500">
                      {articleCount} articles
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}