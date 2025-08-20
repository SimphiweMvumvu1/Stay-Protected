import React, { useState, useEffect } from 'react';
import { MobileContainer } from './components/MobileContainer';
import { SplashScreen } from './components/SplashScreen';
import { Dashboard } from './components/Dashboard';
import { CommunityChat } from './components/CommunityChat';
import { EmergencyCall } from './components/EmergencyCall';
import { MapTracker } from './components/MapTracker';
import { NewsFeed } from './components/NewsFeed';
import { Navigation } from './components/Navigation';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeScreen, setActiveScreen] = useState('dashboard');

  useEffect(() => {
    // Simulate loading time for splash screen
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const renderActiveScreen = () => {
    switch (activeScreen) {
      case 'dashboard':
        return <Dashboard />;
      case 'chat':
        return <CommunityChat />;
      case 'emergency':
        return <EmergencyCall />;
      case 'map':
        return <MapTracker />;
      case 'news':
        return <NewsFeed />;
      default:
        return <Dashboard />;
    }
  };

  if (isLoading) {
    return (
      <MobileContainer>
        <SplashScreen />
      </MobileContainer>
    );
  }

  return (
    <MobileContainer>
      <div className="relative h-full overflow-hidden">
        {/* Main Content - With bottom padding to account for sticky nav */}
        <div className="h-full overflow-hidden pb-20">
          {renderActiveScreen()}
        </div>
        
        {/* Sticky Bottom Navigation - Absolutely positioned */}
        <div className="absolute bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200">
          <Navigation 
            activeScreen={activeScreen} 
            onScreenChange={setActiveScreen} 
          />
        </div>
      </div>
    </MobileContainer>
  );
}