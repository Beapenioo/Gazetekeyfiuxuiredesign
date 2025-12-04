import { Article } from '../App';
import { Clock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface NewsCardProps {
  article: Article;
  onClick: () => void;
}

export function NewsCard({ article, onClick }: NewsCardProps) {
  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      politics: 'bg-blue-500/20 text-blue-400',
      sports: 'bg-green-500/20 text-green-400',
      tech: 'bg-purple-500/20 text-purple-400',
      business: 'bg-yellow-500/20 text-yellow-400',
      world: 'bg-cyan-500/20 text-cyan-400',
      health: 'bg-red-500/20 text-red-400',
      entertainment: 'bg-pink-500/20 text-pink-400',
      science: 'bg-indigo-500/20 text-indigo-400',
    };
    return colors[category] || 'bg-gray-500/20 text-gray-400';
  };

  return (
    <button
      onClick={onClick}
      className="w-full bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-purple-500/50 transition-all duration-200 group text-left"
    >
      {/* Image */}
      <div className="relative h-48 w-full overflow-hidden bg-gray-800">
        <ImageWithFallback
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3">
          <span className={`px-3 py-1 rounded-full text-xs ${getCategoryColor(article.category)}`}>
            {article.category.charAt(0).toUpperCase() + article.category.slice(1)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Source & Time */}
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-gray-800 flex items-center justify-center">
              <span className="text-[10px]">{article.sourceLogo}</span>
            </div>
            <span>{article.source}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>{article.time}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-white line-clamp-2 group-hover:text-purple-400 transition-colors">
          {article.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-400 line-clamp-2">
          {article.description}
        </p>
      </div>
    </button>
  );
}
