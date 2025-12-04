import { ArrowLeft, Share2, Bookmark, Clock } from 'lucide-react';
import { Article } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ArticleScreenProps {
  article: Article;
  onBack: () => void;
}

export function ArticleScreen({ article, onBack }: ArticleScreenProps) {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header with Back Button */}
      <div className="bg-gray-900 border-b border-gray-800">
        <div className="max-w-4xl mx-auto px-6 py-6 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Feed</span>
          </button>
          
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors flex items-center gap-2">
              <Bookmark className="w-5 h-5" />
              <span>Save</span>
            </button>
            <button className="px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors flex items-center gap-2">
              <Share2 className="w-5 h-5" />
              <span>Share</span>
            </button>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-4xl mx-auto px-6 py-12 space-y-8">
        {/* Category Badge */}
        <div>
          <span className="px-4 py-2 rounded-full text-sm bg-purple-500/20 text-purple-400">
            {article.category.charAt(0).toUpperCase() + article.category.slice(1)}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-white text-5xl leading-tight">
          {article.title}
        </h1>

        {/* Meta Information */}
        <div className="flex items-center gap-6 text-gray-400 pb-8 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center">
              <span className="text-lg">{article.sourceLogo}</span>
            </div>
            <span className="text-lg">{article.source}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            <span className="text-lg">{article.time}</span>
          </div>
        </div>

        {/* Featured Image */}
        <div className="rounded-2xl overflow-hidden bg-gray-900">
          <ImageWithFallback
            src={article.image}
            alt={article.title}
            className="w-full h-96 object-cover"
          />
        </div>

        {/* Description */}
        <p className="text-gray-300 text-xl leading-relaxed">
          {article.description}
        </p>

        {/* Article Content */}
        <div className="prose prose-invert prose-lg max-w-none">
          <div className="text-gray-400 leading-relaxed whitespace-pre-line text-lg">
            {article.content}
          </div>
        </div>
      </div>
    </div>
  );
}