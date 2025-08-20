import React from 'react';
import { Logo } from './Logo';

export function SplashScreen() {
  return (
    <div className="w-full h-full gradient-blue flex flex-col items-center justify-center text-white">
      <div className="flex flex-col items-center space-y-6">
        <Logo size="xl" showText={false} variant="white" />
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2">StaySafe</h1>
          <p className="text-blue-100 text-lg">Community Safety & Security</p>
        </div>
      </div>
      
      {/* Loading indicator */}
      <div className="absolute bottom-20 flex flex-col items-center space-y-4">
        <div className="flex space-x-2">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-white rounded-full animate-pulse delay-100"></div>
          <div className="w-2 h-2 bg-white rounded-full animate-pulse delay-200"></div>
        </div>
        <p className="text-blue-100 text-sm">Loading...</p>
      </div>
    </div>
  );
}