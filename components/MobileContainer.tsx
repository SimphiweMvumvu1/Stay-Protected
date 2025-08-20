import React from 'react';

interface MobileContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function MobileContainer({ children, className = '' }: MobileContainerProps) {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className={`relative w-full max-w-sm mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden ${className}`}>
        {/* Status bar */}
        <div className="bg-black text-white px-6 py-2 flex justify-between items-center text-sm">
          <span>9:41</span>
          <div className="flex items-center gap-1">
            <div className="w-4 h-2 border border-white rounded-sm">
              <div className="w-3 h-1 bg-white rounded-sm"></div>
            </div>
          </div>
        </div>
        
        {/* App content */}
        <div className="relative min-h-[700px] bg-white">
          {children}
        </div>
        
        {/* Home indicator */}
        <div className="bg-white pb-2 flex justify-center">
          <div className="w-32 h-1 bg-black rounded-full opacity-30"></div>
        </div>
      </div>
    </div>
  );
}