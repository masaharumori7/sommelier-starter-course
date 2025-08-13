import React from 'react';
import { Wine, BookOpen, Award, Users, ChevronRight, Sparkles } from 'lucide-react';

interface HomePageProps {
  onStartCourse: () => void;
  onSelectWeek: (weekId: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onStartCourse, onSelectWeek }) => {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 dark:from-purple-900/40 dark:to-pink-900/40"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <Wine className="h-16 w-16 text-purple-600 dark:text-purple-400" />
                <Sparkles className="h-6 w-6 text-pink-500 absolute -top-1 -right-1 animate-pulse" />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6 tracking-tight">
              Master the Art of
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent block">
                Wine Appreciation
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Embark on a delightful 8-week journey to deepen your wine knowledge and appreciation. 
              Learn wine fundamentals, develop your palate, and discover the world's finest regions at your own pace.
            </p>
            <button
              onClick={onStartCourse}
              className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-full hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Start Your Journey
              <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Perfect for Wine Enthusiasts
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Comprehensive curriculum designed for wine lovers who want to deepen their appreciation and knowledge
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="h-8 w-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Comprehensive Learning</h3>
              <p className="text-gray-600 dark:text-gray-300">
                8 weeks of engaging content covering everything from grape varieties to food pairing for everyday enjoyment
              </p>
            </div>

            <div className="group text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                <Award className="h-8 w-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Interactive Quizzes</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Fun quizzes after each module to test your knowledge and track your wine learning journey
              </p>
            </div>

            <div className="group text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                <Users className="h-8 w-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Self-Paced Learning</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Study at your own pace with well-structured content perfect for busy wine enthusiasts
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Course Preview Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              What You'll Discover
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Explore the fascinating world of wine through these engaging topics
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { week: 1, title: 'Wine History & Profession', icon: '🍷' },
              { week: 2, title: 'Grape Varieties', icon: '🍇' },
              { week: 3, title: 'Viticulture Science', icon: '🌱' },
              { week: 4, title: 'Winemaking Process', icon: '⚗️' },
              { week: 5, title: 'World Wine Regions', icon: '🌍' },
              { week: 6, title: 'Tasting Theory', icon: '👃' },
              { week: 7, title: 'Service & Storage', icon: '🥂' },
              { week: 8, title: 'Food Pairing', icon: '🍽️' }
            ].map((item) => (
              <div 
                key={item.week} 
                onClick={() => onSelectWeek(`week${item.week}`)}
                className="group bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  Week {item.week}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Begin Your Wine Journey?
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Join thousands of wine lovers who have deepened their appreciation and knowledge
          </p>
          <button
            onClick={onStartCourse}
            className="group inline-flex items-center px-10 py-5 bg-white text-purple-600 font-semibold rounded-full hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Start Learning Today
            <ChevronRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;