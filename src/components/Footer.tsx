import React from 'react';
import { Github } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center text-sm text-gray-600 dark:text-gray-400">
          Questions or Feedback? Please visit our{' '}
          <a 
            href="https://github.com/masaharumori7/sommelier-starter-course"
            target="_blank" 
            rel="noopener noreferrer"
            className="text-purple-600 dark:text-purple-400 hover:underline inline-flex items-center"
          >
            <Github className="h-4 w-4 mr-1" />
            GitHub page
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
