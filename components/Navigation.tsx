import React from 'react';
import { Button } from './ui/button';
import { 
  Home, 
  MessageSquare, 
  Phone, 
  Map, 
  Newspaper,
  Shield
} from 'lucide-react';

interface NavigationProps {
  activeScreen: string;
  onScreenChange: (screen: string) => void;
}

export function Navigation({ activeScreen, onScreenChange }: NavigationProps) {
  const navItems = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'chat', label: 'Chat', icon: MessageSquare },
    { id: 'emergency', label: 'Emergency', icon: Phone },
    { id: 'map', label: 'Map', icon: Map },
    { id: 'news', label: 'News', icon: Newspaper }
  ];

  return (
    <div className="bg-white border-t border-gray-200 px-4 py-2 shadow-lg">
      <div className="grid grid-cols-5 gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeScreen === item.id;
          return (
            <Button
              key={item.id}
              variant="ghost"
              size="sm"
              onClick={() => onScreenChange(item.id)}
              className={`flex flex-col gap-1 h-14 p-1 transition-all duration-200 ${
                isActive 
                  ? 'text-[#003ce0] bg-blue-50 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <Icon className={`w-5 h-5 ${
                item.id === 'emergency' ? 'text-red-500' : 
                isActive ? 'text-[#003ce0]' : ''
              }`} />
              <span className={`text-xs ${isActive ? 'font-medium' : ''}`}>
                {item.label}
              </span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}