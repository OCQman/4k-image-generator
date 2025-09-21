
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-4 border-b border-indigo-500/30">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
          4K AI Image Generator
        </h1>
        <p className="text-gray-400 mt-1 text-sm md:text-base">Powered by Gemini</p>
      </div>
    </header>
  );
};

export default Header;
