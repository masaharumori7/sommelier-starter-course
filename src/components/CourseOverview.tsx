import React from 'react';
import { BookOpen, Clock, CheckCircle, ArrowRight } from 'lucide-react';

interface CourseOverviewProps {
  onSelectWeek: (weekId: string) => void;
}

const CourseOverview: React.FC<CourseOverviewProps> = ({ onSelectWeek }) => {
  const weeks = [
    {
      id: 'week1',
      number: 1,
      title: 'Introduction to Wine and the Sommelier Profession',
      duration: '2 hours',
      description: 'Explore wine history from ancient civilizations to modern times, understand the sommelier role, and discover the global wine industry.',
      topics: ['Ancient wine origins', 'Sommelier responsibilities', 'Global wine markets', 'Industry trends']
    },
    {
      id: 'week2',
      number: 2,
      title: 'Grape Varieties and Their Characteristics',
      duration: '2.5 hours',
      description: 'Master the major red and white grape varieties, their flavor profiles, and regional expressions worldwide.',
      topics: ['Major red varieties', 'White grape characteristics', 'Regional expressions', 'Lesser-known varieties']
    },
    {
      id: 'week3',
      number: 3,
      title: 'Viticulture – The Science of Grape Growing',
      duration: '2 hours',
      description: 'Understand terroir, vineyard management, and how environmental factors influence wine quality and character.',
      topics: ['Terroir concepts', 'Soil and climate', 'Vineyard practices', 'Climate change impacts']
    },
    {
      id: 'week4',
      number: 4,
      title: 'Vinification – The Winemaking Process',
      duration: '2.5 hours',
      description: 'Learn red, white, rosé, and sparkling wine production methods, plus natural and biodynamic approaches.',
      topics: ['Red wine production', 'White wine techniques', 'Sparkling methods', 'Natural winemaking']
    },
    {
      id: 'week5',
      number: 5,
      title: 'Major Wine Regions of the World',
      duration: '3 hours',
      description: 'Journey through Old World classics and New World innovations, discovering signature styles and terroir.',
      topics: ['Old World regions', 'New World styles', 'Emerging markets', 'Regional classifications']
    },
    {
      id: 'week6',
      number: 6,
      title: 'Wine Tasting Theory',
      duration: '2 hours',
      description: 'Master the science of taste and smell, develop professional tasting methodology and wine vocabulary.',
      topics: ['Sensory analysis', 'Tasting technique', 'Flavor descriptors', 'Professional evaluation']
    },
    {
      id: 'week7',
      number: 7,
      title: 'Wine Service and Storage',
      duration: '2 hours',
      description: 'Perfect service etiquette, storage conditions, and learn to identify and handle wine faults.',
      topics: ['Service protocols', 'Storage requirements', 'Wine faults', 'Decanting techniques']
    },
    {
      id: 'week8',
      number: 8,
      title: 'Food and Wine Pairing Principles',
      duration: '2.5 hours',
      description: 'Master pairing principles, balance flavors, and explore cultural traditions in food and wine matching.',
      topics: ['Pairing theory', 'Flavor balance', 'Cultural traditions', 'Modern applications']
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
          Wine Learning Journey
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
          Discover the fascinating world of wine through our comprehensive 8-week program. 
          Each module builds upon the previous, creating a complete foundation in wine appreciation.
        </p>
        
        <div className="flex flex-wrap justify-center gap-6 text-sm">
          <div className="flex items-center bg-white dark:bg-gray-800 px-4 py-2 rounded-full shadow-md">
            <Clock className="h-4 w-4 text-purple-600 mr-2" />
            <span className="text-gray-700 dark:text-gray-300">20+ hours content</span>
          </div>
          <div className="flex items-center bg-white dark:bg-gray-800 px-4 py-2 rounded-full shadow-md">
            <BookOpen className="h-4 w-4 text-purple-600 mr-2" />
            <span className="text-gray-700 dark:text-gray-300">Interactive quizzes</span>
          </div>
          <div className="flex items-center bg-white dark:bg-gray-800 px-4 py-2 rounded-full shadow-md">
            <CheckCircle className="h-4 w-4 text-purple-600 mr-2" />
            <span className="text-gray-700 dark:text-gray-300">Self-paced learning</span>
          </div>
        </div>
      </div>

      {/* Course Modules */}
      <div className="space-y-8">
        {weeks.map((week, index) => (
          <div
            key={week.id}
            className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
          >
            <div className="p-8">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center mb-4">
                    <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-bold text-lg mr-4">
                      {week.number}
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {week.title}
                      </h2>
                      <p className="text-purple-600 dark:text-purple-400 font-medium">
                        {week.duration}
                      </p>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg leading-relaxed">
                    {week.description}
                  </p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                    {week.topics.map((topic, topicIndex) => (
                      <div
                        key={topicIndex}
                        className="flex items-center text-sm text-gray-700 dark:text-gray-300"
                      >
                        <div className="w-2 h-2 bg-purple-400 rounded-full mr-2"></div>
                        {topic}
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="mt-6 lg:mt-0 lg:ml-8">
                  <button
                    onClick={() => onSelectWeek(week.id)}
                    className="group/btn inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-full hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    Start Week {week.number}
                    <ArrowRight className="ml-2 h-5 w-5 group-hover/btn:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>
              </div>
            </div>
            
            {/* Progress indicator */}
            <div className="h-2 bg-gray-100 dark:bg-gray-700">
              <div 
                className="h-full bg-gradient-to-r from-purple-600 to-pink-600 transition-all duration-1000 ease-out"
                style={{ width: '0%' }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="mt-16 text-center">
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Ready to Begin Your Journey?
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Start with Week 1 and progress through each module at your own pace
          </p>
          <button
            onClick={() => onSelectWeek('week1')}
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-full hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Start with Week 1
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseOverview;