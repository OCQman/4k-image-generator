
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-4 mt-8 border-t border-indigo-500/30">
      <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} 4K AI Image Generator. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
