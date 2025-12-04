import { Home, Grid3x3, User, Sparkles } from 'lucide-react';
import { Screen } from '../App';
import logo from 'figma:asset/c4e9ac6dc2a3409fcf8fdd1d3c4e40d9b72fce4c.png';

interface TopNavProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export function TopNav({ currentScreen, onNavigate }: TopNavProps) {
  const navItems = [
    { id: 'home' as Screen, icon: Home, label: 'Home' },
    { id: 'categories' as Screen, icon: Grid3x3, label: 'Categories' },
    { id: 'profile' as Screen, icon: User, label: 'Profile' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-gray-900 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img src={logo} alt="GazeteKeyfi Logo" className="w-12 h-12 object-contain" />
            <h1 className="text-white text-2xl">GazeteKeyfi</h1>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentScreen === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`
                    flex items-center gap-2 px-6 py-3 rounded-lg transition-all duration-200
                    ${isActive 
                      ? 'bg-purple-500 text-white' 
                      : 'text-gray-400 hover:text-white hover:bg-gray-800'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}