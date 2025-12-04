import { useState, useEffect } from 'react';
import { OnboardingScreen } from './components/OnboardingScreen';
import { HomeScreen } from './components/HomeScreen';
import { ArticleScreen } from './components/ArticleScreen';
import { CategoriesScreen } from './components/CategoriesScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { TopNav } from './components/TopNav';

export type Screen = 'onboarding' | 'home' | 'article' | 'categories' | 'profile';
export type Category = 'politics' | 'sports' | 'tech' | 'business' | 'world' | 'health' | 'entertainment' | 'science';

export interface Article {
  id: string;
  title: string;
  description: string;
  content: string;
  category: Category;
  source: string;
  sourceLogo: string;
  image: string;
  time: string;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('onboarding');
  const [selectedInterests, setSelectedInterests] = useState<Category[]>([]);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

  useEffect(() => {
    // Check if user has completed onboarding
    const completed = localStorage.getItem('onboardingCompleted');
    if (completed === 'true') {
      setHasCompletedOnboarding(true);
      setCurrentScreen('home');
      const interests = localStorage.getItem('selectedInterests');
      if (interests) {
        setSelectedInterests(JSON.parse(interests));
      }
    }
  }, []);

  const handleCompleteOnboarding = (interests: Category[]) => {
    setSelectedInterests(interests);
    setHasCompletedOnboarding(true);
    setCurrentScreen('home');
    localStorage.setItem('onboardingCompleted', 'true');
    localStorage.setItem('selectedInterests', JSON.stringify(interests));
  };

  const handleArticleClick = (article: Article) => {
    setSelectedArticle(article);
    setCurrentScreen('article');
  };

  const handleBackToFeed = () => {
    setCurrentScreen('home');
    setSelectedArticle(null);
  };

  const handleNavigation = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  return (
    <div className="bg-gray-950 min-h-screen">
      {!hasCompletedOnboarding && currentScreen === 'onboarding' && (
        <OnboardingScreen onComplete={handleCompleteOnboarding} />
      )}
      
      {hasCompletedOnboarding && (
        <>
          <TopNav currentScreen={currentScreen} onNavigate={handleNavigation} />
          
          {currentScreen === 'home' && (
            <HomeScreen 
              selectedInterests={selectedInterests}
              onArticleClick={handleArticleClick}
            />
          )}
          
          {currentScreen === 'article' && selectedArticle && (
            <ArticleScreen 
              article={selectedArticle}
              onBack={handleBackToFeed}
            />
          )}
          
          {currentScreen === 'categories' && (
            <CategoriesScreen onArticleClick={handleArticleClick} />
          )}
          
          {currentScreen === 'profile' && (
            <ProfileScreen 
              selectedInterests={selectedInterests}
              setSelectedInterests={setSelectedInterests}
            />
          )}
        </>
      )}
    </div>
  );
}