import { Category } from '../App';
import { User, Settings, Bell, Moon } from 'lucide-react';

interface ProfileScreenProps {
  selectedInterests: Category[];
  setSelectedInterests: (interests: Category[]) => void;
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

export function ProfileScreen({ selectedInterests, setSelectedInterests }: ProfileScreenProps) {
  const toggleInterest = (category: Category) => {
    if (selectedInterests.includes(category)) {
      if (selectedInterests.length > 3) {
        const newInterests = selectedInterests.filter(c => c !== category);
        setSelectedInterests(newInterests);
        localStorage.setItem('selectedInterests', JSON.stringify(newInterests));
      }
    } else {
      if (selectedInterests.length < 5) {
        const newInterests = [...selectedInterests, category];
        setSelectedInterests(newInterests);
        localStorage.setItem('selectedInterests', JSON.stringify(newInterests));
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <div className="bg-gray-900 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h2 className="text-white text-3xl mb-2">Profile & Settings</h2>
          <p className="text-gray-400">
            Manage your preferences and account settings
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* User Info */}
        <div className="bg-gray-900 rounded-2xl p-8 mb-8 border border-gray-800">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-purple-500 flex items-center justify-center">
              <User className="w-12 h-12 text-white" />
            </div>
            <div>
              <h3 className="text-white text-2xl mb-2">News Reader</h3>
              <p className="text-gray-400 text-lg">news@gazetekeyfi.com</p>
            </div>
          </div>
        </div>

        {/* Interests Section */}
        <div className="bg-gray-900 rounded-2xl p-8 mb-8 border border-gray-800">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-white text-2xl">Your Interests</h3>
            <span className="text-gray-400 text-lg">
              {selectedInterests.length} / 5 selected
            </span>
          </div>
          
          <div className="grid grid-cols-4 gap-4 mb-4">
            {CATEGORIES.map((category) => {
              const isSelected = selectedInterests.includes(category.id);
              const isDisabled = !isSelected && selectedInterests.length >= 5;
              const cannotRemove = isSelected && selectedInterests.length <= 3;

              return (
                <button
                  key={category.id}
                  onClick={() => toggleInterest(category.id)}
                  disabled={isDisabled || cannotRemove}
                  className={`
                    p-6 rounded-xl transition-all duration-200 flex flex-col items-center gap-3
                    ${isSelected 
                      ? 'bg-purple-500 border-2 border-purple-400' 
                      : 'bg-gray-950 border-2 border-gray-800 hover:border-gray-700'
                    }
                    ${(isDisabled || cannotRemove) ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                  `}
                >
                  <span className="text-4xl">{category.emoji}</span>
                  <span className={`${isSelected ? 'text-white' : 'text-gray-400'}`}>
                    {category.label}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-gray-600">
            Select 3-5 topics to personalize your feed
          </p>
        </div>

        {/* Settings */}
        <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800">
          <h3 className="text-white text-2xl mb-6">Settings</h3>
          
          <div className="space-y-4">
            <button className="w-full bg-gray-950 rounded-xl p-6 flex items-center justify-between hover:bg-gray-800 transition-colors">
              <div className="flex items-center gap-4">
                <Bell className="w-6 h-6 text-gray-400" />
                <span className="text-white text-lg">Notifications</span>
              </div>
              <span className="text-gray-500">On</span>
            </button>

            <button className="w-full bg-gray-950 rounded-xl p-6 flex items-center justify-between hover:bg-gray-800 transition-colors">
              <div className="flex items-center gap-4">
                <Moon className="w-6 h-6 text-gray-400" />
                <span className="text-white text-lg">Dark Mode</span>
              </div>
              <span className="text-gray-500">Always On</span>
            </button>

            <button className="w-full bg-gray-950 rounded-xl p-6 flex items-center justify-between hover:bg-gray-800 transition-colors">
              <div className="flex items-center gap-4">
                <Settings className="w-6 h-6 text-gray-400" />
                <span className="text-white text-lg">Preferences</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}