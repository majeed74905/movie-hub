
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 mt-12">
      <div className="container mx-auto px-4 py-6 text-center text-gray-400">
        <p>&copy; {new Date().getFullYear()} CineSphere. All rights reserved.</p>
        <p className="text-sm mt-2">A conceptual design for a modern movie booking experience.</p>
      </div>
    </footer>
  );
};

export default Footer;
