import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 w-8 h-8 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <h1 className="text-xl font-semibold text-slate-800 tracking-tight">ProHeadshot AI</h1>
          </div>
          <div className="hidden md:flex items-center space-x-4">
             <span className="text-sm text-slate-500">Powered by Gemini 2.5</span>
          </div>
        </div>
      </div>
    </header>
  );
};