import { useState } from 'react';
import { Trophy, Award, Download } from 'lucide-react';
import { quizData } from '../data/quizData';
import CertificateGenerator from './CertificateGenerator';


const ScorePage = ({ score, selectedSubject, selectedClass, difficulty, onRestart, onBack, achievementTracker }) => {
  const [showCertificate, setShowCertificate] = useState(false);
  const questions = quizData[selectedSubject]?.[difficulty] || [];
  const totalQuestions = questions.length;
  const percentage = totalQuestions > 0 ? (score / (totalQuestions * (difficulty === 'easy' ? 1 : difficulty === 'medium' ? 1.5 : 2))) * 100 : 0;
  
  const unlockedAchievements = achievementTracker.getUnlockedAchievements();
  const stats = achievementTracker.getStats();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8 text-center">
          <Trophy className="w-24 h-24 text-yellow-500 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Quiz Completed!</h2>
          
          <div className="bg-indigo-50 rounded-xl p-6 mb-6">
            <div className="text-5xl font-bold text-indigo-600 mb-2">
              {score} pts
            </div>
            <div className="text-xl text-gray-600">Score: {percentage.toFixed(0)}%</div>
            <div className="text-sm text-gray-500 mt-2 capitalize">
              Difficulty: {difficulty} • {totalQuestions} questions
            </div>
          </div>

          {/* Performance Message */}
          {percentage >= 80 && (
            <div className="flex items-center justify-center gap-2 text-green-600 mb-4">
              <Award className="w-6 h-6" />
              <span className="text-lg font-semibold">Excellent Work!</span>
            </div>
          )}
          {percentage >= 60 && percentage < 80 && (
            <div className="text-blue-600 text-lg font-semibold mb-4">Good Job!</div>
          )}
          {percentage < 60 && (
            <div className="text-orange-600 text-lg font-semibold mb-4">Keep Practicing!</div>
          )}

          {/* Stats Summary */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-gray-700 mb-3">Your Progress</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-2xl font-bold text-indigo-600">{stats.quizzes_completed}</div>
                <div className="text-xs text-gray-600">Total Quizzes</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">{stats.perfect_scores}</div>
                <div className="text-xs text-gray-600">Perfect Scores</div>
              </div>
            </div>
          </div>

          {/* Recent Achievements */}
          {unlockedAchievements.length > 0 && (
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 mb-6 border border-yellow-200">
              <h3 className="font-semibold text-gray-700 mb-2 flex items-center justify-center gap-2">
                <Award className="w-5 h-5 text-yellow-600" />
                Your Achievements ({unlockedAchievements.length})
              </h3>
              <div className="flex flex-wrap gap-2 justify-center">
                {unlockedAchievements.slice(-3).map((achievement) => (
                  <div
                    key={achievement.id}
                    className="bg-white px-3 py-2 rounded-lg border border-yellow-300 flex items-center gap-2"
                    title={achievement.description}
                  >
                    <span className="text-xl">{achievement.icon}</span>
                    <span className="text-xs font-medium text-gray-700">{achievement.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Buttons */}
          <div className="space-y-2">
            {percentage >= 60 && (
              <button
                onClick={() => setShowCertificate(true)}
                className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-3 rounded-lg hover:from-yellow-600 hover:to-orange-600 transition-colors font-semibold flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download Certificate
              </button>
            )}
            <button
              onClick={onRestart}
              className="w-full bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors font-semibold"
            >
              Retry Quiz
            </button>
            <button
              onClick={onBack}
              className="w-full bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
            >
              Choose Another Subject
            </button>
          </div>
        </div>
      </div>

      {/* Certificate Modal */}
      {showCertificate && (
        <CertificateGenerator
          score={score}
          total={totalQuestions}
          subject={selectedSubject}
          selectedClass={selectedClass}
          difficulty={difficulty}
          onClose={() => setShowCertificate(false)}
        />
      )}
    </div>
  );
};

export default ScorePage;