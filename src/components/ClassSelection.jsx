import React from 'react';
import { BookOpen, Award, Trophy } from 'lucide-react';

const ClassSelection = ({ onClassSelect, achievementTracker }) => {
  const classes = [6, 7, 8, 9, 10, 11, 12];
  const stats = achievementTracker.getStats();
  const unlockedAchievements = achievementTracker.getUnlockedAchievements();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header with Stats */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <BookOpen className="w-16 h-16 text-indigo-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Learning & Quiz Platform</h1>
          <p className="text-lg text-gray-600">Select your class to get started</p>
        </div>

        {/* Stats Bar */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Trophy className="w-6 h-6 text-yellow-500" />
              </div>
              <div className="text-2xl font-bold text-indigo-600">
                {stats.quizzes_completed}
              </div>
              <div className="text-sm text-gray-600">Quizzes Completed</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Award className="w-6 h-6 text-green-500" />
              </div>
              <div className="text-2xl font-bold text-indigo-600">
                {stats.perfect_scores}
              </div>
              <div className="text-sm text-gray-600">Perfect Scores</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <span className="text-2xl">🏆</span>
              </div>
              <div className="text-2xl font-bold text-indigo-600">
                {unlockedAchievements.length}
              </div>
              <div className="text-sm text-gray-600">Achievements</div>
            </div>
          </div>

          {/* Recent Achievements */}
          {unlockedAchievements.length > 0 && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <h3 className="text-sm font-semibold text-gray-700 mb-2">Recent Achievements:</h3>
              <div className="flex gap-2 overflow-x-auto">
                {unlockedAchievements.slice(-5).map((achievement) => (
                  <div
                    key={achievement.id}
                    className="bg-gradient-to-br from-yellow-50 to-orange-50 px-3 py-2 rounded-lg border border-yellow-200 flex items-center gap-2 whitespace-nowrap"
                  >
                    <span className="text-xl">{achievement.icon}</span>
                    <span className="text-xs font-medium text-gray-700">{achievement.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Class Selection */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {classes.map((classNum) => (
            <button
              key={classNum}
              onClick={() => onClassSelect(classNum)}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transform hover:scale-105 transition-all duration-200 border-2 border-transparent hover:border-indigo-500"
            >
              <div className="text-4xl font-bold text-indigo-600 mb-2">Class {classNum}</div>
              <div className="text-sm text-gray-500">Click to select</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClassSelection;