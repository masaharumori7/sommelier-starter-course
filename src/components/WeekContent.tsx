import React, { useState, useEffect } from 'react';
import { BookOpen, Clock, CheckCircle2, ArrowRight, Lightbulb, ExternalLink } from 'lucide-react';
import Quiz from './Quiz';
import { WeekContent as WeekContentType } from '../data/weekContent';
import { quizData } from '../data/quizData';

interface WeekContentProps {
  content: WeekContentType;
  completedSections: Set<number>;
  onSectionComplete: (sectionIndex: number) => void;
}

const WeekContent: React.FC<WeekContentProps> = ({ content, completedSections, onSectionComplete }) => {
  const [currentSection, setCurrentSection] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);

  // Reset section and quiz state when week changes
  useEffect(() => {
    setCurrentSection(0);
    setShowQuiz(false);
  }, [content.week]);

  const currentQuiz = quizData.find(q => q.week === content.week);

  const markSectionComplete = (sectionIndex: number) => {
    onSectionComplete(sectionIndex);
  };

  const progress = (completedSections.size / content.sections.length) * 100;

  if (showQuiz && currentQuiz) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => setShowQuiz(false)}
          className="mb-6 flex items-center text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors duration-200"
        >
          ← Back to Content
        </button>
        <Quiz quiz={currentQuiz} />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-bold text-lg mr-4">
            {content.week}
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              {content.title}
            </h1>
            <div className="flex items-center text-purple-600 dark:text-purple-400 mt-2">
              <Clock className="h-4 w-4 mr-2" />
              <span className="font-medium">{content.duration}</span>
            </div>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-4">
          <div
            className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        
        <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
          {content.overview}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sticky top-24">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">Course Sections</h3>
            <nav className="space-y-2">
              {content.sections.map((section, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSection(index)}
                  className={`w-full text-left p-3 rounded-lg transition-all duration-200 flex items-center justify-between ${
                    currentSection === index
                      ? 'bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-gray-700'
                  }`}
                >
                  <span className="text-sm font-medium">{section.title}</span>
                  {completedSections.has(index) && (
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                  )}
                </button>
              ))}
            </nav>
            
            {progress === 100 && currentQuiz && (
              <button
                onClick={() => setShowQuiz(true)}
                className="w-full mt-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-3 px-4 rounded-lg hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
              >
                Take Quiz
              </button>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {content.sections[currentSection].title}
                </h2>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {currentSection + 1} of {content.sections.length}
                </div>
              </div>
              
              <div className="prose prose-lg max-w-none dark:prose-invert">
                {content.sections[currentSection].content.map((paragraph, index) => (
                  <p key={index} className="mb-6 text-gray-700 dark:text-gray-300 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
              
              <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-200 dark:border-gray-700">
                <div className="w-full sm:w-auto flex justify-between sm:justify-start gap-3">
                  <button
                    onClick={() => setCurrentSection(Math.max(0, currentSection - 1))}
                    disabled={currentSection === 0}
                    className={`flex-1 sm:flex-none flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium transition-all duration-200 text-sm sm:text-base ${
                      currentSection === 0
                        ? 'bg-gray-100 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                        : 'bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 hover:bg-purple-200 dark:hover:bg-purple-800'
                    }`}
                  >
                    <ArrowRight className="h-4 w-4 transform rotate-180 mr-0 sm:mr-2" />
                    <span className="hidden sm:inline">Previous</span>
                  </button>
                  
                  <button
                    onClick={() => setCurrentSection(Math.min(content.sections.length - 1, currentSection + 1))}
                    disabled={currentSection === content.sections.length - 1}
                    className={`flex-1 sm:flex-none flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium transition-all duration-200 text-sm sm:text-base ${
                      currentSection === content.sections.length - 1
                        ? 'bg-gray-100 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                        : 'bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 hover:bg-purple-200 dark:hover:bg-purple-800'
                    }`}
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ArrowRight className="ml-0 sm:ml-2 h-4 w-4" />
                  </button>
                </div>
                
                {progress === 100 && currentQuiz ? (
                  <button
                    onClick={() => setShowQuiz(true)}
                    className="w-full sm:w-auto flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-200 text-sm sm:text-base"
                  >
                    <span className="whitespace-nowrap">Take Quiz</span>
                  </button>
                ) : !completedSections.has(currentSection) ? (
                  <button
                    onClick={() => markSectionComplete(currentSection)}
                    className="w-full sm:w-auto flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-lg hover:bg-green-200 dark:hover:bg-green-800 transition-all duration-200 text-sm sm:text-base"
                  >
                    <CheckCircle2 className="h-4 w-4 mr-1 sm:mr-2" />
                    <span className="whitespace-nowrap">Mark Complete</span>
                  </button>
                ) : null}
              </div>
            </div>
          </div>
          
          {/* Key Takeaways */}
          <div className="mt-6 sm:mt-8 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-4 sm:p-6 md:p-8">
            <div className="flex items-center mb-6">
              <Lightbulb className="h-6 w-6 text-purple-600 dark:text-purple-400 mr-3" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Key Takeaways</h3>
            </div>
            <ul className="space-y-3">
              {content.keyTakeaways.map((takeaway, index) => (
                <li key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700 dark:text-gray-300">{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Additional Resources */}
          <div className="mt-6 sm:mt-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 sm:p-6 md:p-8">
            <div className="flex items-center mb-6">
              <BookOpen className="h-6 w-6 text-purple-600 dark:text-purple-400 mr-3" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Additional Resources</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {content.additionalResources.map((resource, index) => (
                <div 
                  key={index} 
                  onClick={() => resource.url && window.open(resource.url, '_blank', 'noopener,noreferrer')}
                  className={`border border-gray-200 dark:border-gray-700 rounded-lg p-4 transition-colors duration-200 ${
                    resource.url 
                      ? 'cursor-pointer hover:border-purple-300 dark:hover:border-purple-600 hover:shadow-md' 
                      : 'hover:bg-gray-50 dark:hover:bg-gray-750'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {resource.title}
                    </h4>
                    {resource.url && <ExternalLink className="h-4 w-4 text-purple-600 dark:text-purple-400" />}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{resource.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeekContent;