import { X, Share2 } from 'lucide-react';

const AchievementModal = ({ achievement, onClose }) => {
  if (!achievement) return null;

  const handleShare = () => {
    const text = `🎉 I just unlocked "${achievement.name}" achievement in Quiz Platform! ${achievement.description}`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Achievement Unlocked!',
        text: text,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(text);
      alert('Achievement copied to clipboard!');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative animate-bounce-in">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">{achievement.icon}</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Achievement Unlocked!
          </h2>
          <h3 className="text-xl font-semibold text-indigo-600 mb-2">
            {achievement.name}
          </h3>
          <p className="text-gray-600 mb-6">{achievement.description}</p>

          <div className="flex gap-3">
            <button
              onClick={handleShare}
              className="flex-1 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors font-semibold flex items-center justify-center gap-2"
            >
              <Share2 className="w-4 h-4" />
              Share
            </button>
            <button
              onClick={onClose}
              className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementModal;