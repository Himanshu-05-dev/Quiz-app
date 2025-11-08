import React from 'react';
import { subjects } from '../data/quizData';
import DifficultySelector from './DifficultySelector';

const SubjectSelection = ({ selectedClass, onSubjectSelect, onBack, selectedDifficulty, onDifficultySelect }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={onBack}
          className="mb-6 px-4 py-2 bg-white rounded-lg shadow hover:shadow-md transition-all"
        >
          ← Back to Classes
        </button>

        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Class {selectedClass}</h2>
          <p className="text-lg text-gray-600">Choose your favourite subject and difficulty</p>
        </div>

        {/* Difficulty Selector */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <DifficultySelector
            selectedDifficulty={selectedDifficulty}
            onSelect={onDifficultySelect}
          />
        </div>

        {/* Subject Selection */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {subjects[selectedClass].map((subject) => (
            <button
              key={subject}
              onClick={() => onSubjectSelect(subject)}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transform hover:scale-105 transition-all duration-200 border-2 border-transparent hover:border-indigo-500 text-left"
            >
              <div className="text-2xl font-bold text-indigo-600 mb-2">{subject}</div>
              <div className="text-sm text-gray-500">
                5 questions • {selectedDifficulty === 'easy' ? '5' : selectedDifficulty === 'medium' ? '7.5' : '10'} points max
              </div>
              <div className="mt-2 text-xs text-gray-400 capitalize">
                {selectedDifficulty} difficulty selected
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SubjectSelection;