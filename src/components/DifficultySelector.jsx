import React from 'react';
import { Trophy, Flame, Zap } from 'lucide-react';

const DifficultySelector = ({ selectedDifficulty, onSelect }) => {
  const difficulties = [
    {
      level: 'easy',
      name: 'Easy',
      icon: Trophy,
      color: 'green',
      points: '1x',
      description: 'Perfect for beginners'
    },
    {
      level: 'medium',
      name: 'Medium',
      icon: Flame,
      color: 'orange',
      points: '1.5x',
      description: 'Test your knowledge'
    },
    {
      level: 'hard',
      name: 'Hard',
      icon: Zap,
      color: 'red',
      points: '2x',
      description: 'Expert challenge'
    }
  ];

  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold text-gray-700 mb-3 text-center">
        Select Difficulty Level
      </h3>
      <div className="grid grid-cols-3 gap-3">
        {difficulties.map(({ level, name, icon: Icon, color, points, description }) => (
          <button
            key={level}
            onClick={() => onSelect(level)}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedDifficulty === level
                ? `border-${color}-500 bg-${color}-50`
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <Icon className={`w-8 h-8 mx-auto mb-2 text-${color}-600`} />
            <div className="font-bold text-gray-800">{name}</div>
            <div className="text-xs text-gray-500 mt-1">{points} Points</div>
            <div className="text-xs text-gray-400 mt-1">{description}</div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default DifficultySelector;