import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import Navigation from './components/Navigation';
import HomePage from './components/HomePage';
import CourseOverview from './components/CourseOverview';
import WeekContent from './components/WeekContent';
import Footer from './components/Footer';
import { weekContent } from './data/weekContent';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [completedSections, setCompletedSections] = useState<Record<string, Set<number>>>({});

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const handlePageChange = (page: string) => {
    setCurrentPage(page);
  };

  const handleSectionComplete = (weekId: string, sectionIndex: number) => {
    setCompletedSections((prev: Record<string, Set<number>>) => ({
      ...prev,
      [weekId]: new Set([...(prev[weekId] || []), sectionIndex])
    }));
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onStartCourse={() => handlePageChange('overview')} onSelectWeek={handlePageChange} />;
      case 'overview':
        return <CourseOverview onSelectWeek={handlePageChange} />;
      case 'week1':
      case 'week2':
      case 'week3':
      case 'week4':
      case 'week5':
      case 'week6':
      case 'week7':
      case 'week8':
        const weekNumber = parseInt(currentPage.replace('week', ''));
        const content = weekContent.find(w => w.week === weekNumber);
        return content ? (
          <WeekContent 
            content={content} 
            completedSections={completedSections[currentPage] || new Set()}
            onSectionComplete={(sectionIndex: number) => handleSectionComplete(currentPage, sectionIndex)}
          />
        ) : <HomePage onStartCourse={() => handlePageChange('overview')} onSelectWeek={handlePageChange} />;
      default:
        return <HomePage onStartCourse={() => handlePageChange('overview')} onSelectWeek={handlePageChange} />;
    }
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50 dark:from-gray-900 dark:to-purple-900 transition-colors duration-300 flex flex-col">
        <Navigation currentPage={currentPage} onPageChange={handlePageChange} />
        <main className="flex-grow">
          {renderPage()}
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;