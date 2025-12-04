import { useState } from 'react';
import { Category } from '../App';
import { Sparkles } from 'lucide-react';
import logo from 'figma:asset/c4e9ac6dc2a3409fcf8fdd1d3c4e40d9b72fce4c.png';

interface OnboardingScreenProps {
  onComplete: (interests: Category[]) => void;
}

const CATEGORIES: { id: Category; label: string; emoji: string }[] = [
  { id: 'politics', label: 'Politics', emoji: '🏛️' },
  { id: 'sports', label: 'Sports', emoji: '⚽' },
  { id: 'tech', label: 'Technology', emoji: '💻' },
  { id: 'business', label: 'Business', emoji: '💼' },
  { id: 'world', label: 'World', emoji: '🌍' },
  { id: 'health', label: 'Health', emoji: '🏥' },
  { id: 'entertainment', label: 'Entertainment', emoji: '🎬' },
  { id: 'science', label: 'Science', emoji: '🔬' },
];

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [selectedInterests, setSelectedInterests] = useState<Category[]>([]);

  const toggleInterest = (category: Category) => {
    if (selectedInterests.includes(category)) {
      setSelectedInterests(selectedInterests.filter(c => c !== category));
    } else {
      if (selectedInterests.length < 5) {
        setSelectedInterests([...selectedInterests, category]);
      }
    }
  };

  const canContinue = selectedInterests.length >= 3;

  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center p-8">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-6">
            <img src={logo} alt="GazeteKeyfi Logo" className="w-16 h-16 object-contain" />
            <h1 className="text-purple-400 text-5xl">GazeteKeyfi</h1>
          </div>
          <p className="text-gray-400 text-xl">
            Select 3-5 topics you're interested in to personalize your news feed
          </p>
        </div>

        {/* Interest Counter */}
        <div className="mb-8 text-center">
          <div className="inline-block bg-gray-900 rounded-full px-6 py-3">
            <span className="text-purple-400 text-xl">{selectedInterests.length}</span>
            <span className="text-gray-500"> / 5 selected</span>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-4 gap-6 mb-12">
          {CATEGORIES.map((category) => {
            const isSelected = selectedInterests.includes(category.id);
            const isDisabled = !isSelected && selectedInterests.length >= 5;

            return (
              <button
                key={category.id}
                onClick={() => toggleInterest(category.id)}
                disabled={isDisabled}
                className={`
                  p-8 rounded-2xl transition-all duration-200 flex flex-col items-center justify-center gap-4
                  ${isSelected 
                    ? 'bg-purple-500 border-2 border-purple-400 shadow-lg shadow-purple-500/50' 
                    : 'bg-gray-900 border-2 border-gray-800 hover:border-gray-700'
                  }
                  ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                `}
              >
                <span className="text-5xl">{category.emoji}</span>
                <span className={`${isSelected ? '' : 'text-gray-400'}`}>
                  {category.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Continue Button */}
        <div className="flex justify-center">
          <button
            onClick={() => onComplete(selectedInterests)}
            disabled={!canContinue}
            className={`
              px-12 py-4 rounded-full transition-all duration-200 text-lg
              ${canContinue
                ? 'bg-purple-500 hover:bg-purple-600 text-white shadow-lg shadow-purple-500/50'
                : 'bg-gray-800 text-gray-600 cursor-not-allowed'
              }
            `}
          >
            {canContinue ? 'Continue to Feed' : 'Select at least 3 topics'}
          </button>
        </div>
      </div>
    </div>
  );
}