import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';
import { quizData, difficultyMultipliers } from '../data/quizData';
import { VoiceRecognition } from '../utils/voiceRecognition';
import VoiceQuizControls from './VoiceQuizControls';

const QuizPage = ({
  selectedClass,
  selectedSubject,
  difficulty,
  currentQuestion,
  setCurrentQuestion,
  score,
  setScore,
  setShowScore,
  selectedAnswer,
  setSelectedAnswer,
  answeredQuestions,
  setAnsweredQuestions,
  onBack,
  isVoiceMode,
  setIsVoiceMode,
  onQuizComplete
}) => {
  const [voiceRecognition] = useState(() => new VoiceRecognition());
  const [isListening, setIsListening] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState('');

  const questions = quizData[selectedSubject]?.[difficulty] || [];
  const currentQuiz = questions[currentQuestion];

  useEffect(() => {
    if (isVoiceMode && currentQuiz) {
      const questionText = `Question ${currentQuestion + 1}: ${currentQuiz.question}. The options are: ${currentQuiz.options.map((opt, i) => `Option ${i + 1}: ${opt}`).join(', ')}`;
      voiceRecognition.speakText(questionText);
    }

    return () => {
      voiceRecognition.stopSpeaking();
    };
  }, [currentQuestion, isVoiceMode, currentQuiz]);

  const handleAnswerClick = (selectedIndex) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(selectedIndex);
    const isCorrect = selectedIndex === currentQuiz.correct;
    
    if (isCorrect) {
      const points = Math.round(difficultyMultipliers[difficulty]);
      setScore(score + points);
    }

    setAnsweredQuestions([...answeredQuestions, {
      question: currentQuestion,
      selectedAnswer: selectedIndex,
      correct: currentQuiz.correct,
      isCorrect
    }]);

    if (isVoiceMode) {
      voiceRecognition.speakText(isCorrect ? 'Correct!' : 'Incorrect!');
    }

    setTimeout(() => {
      const nextQuestion = currentQuestion + 1;
      if (nextQuestion < questions.length) {
        setCurrentQuestion(nextQuestion);
        setSelectedAnswer(null);
        setVoiceTranscript('');
      } else {
        const finalScore = isCorrect ? score + Math.round(difficultyMultipliers[difficulty]) : score;
        onQuizComplete(finalScore, questions.length);
        setShowScore(true);
      }
    }, 1500);
  };

  const handleVoiceAnswer = () => {
    if (isListening || selectedAnswer !== null) return;

    setIsListening(true);
    voiceRecognition.startListening(
      (transcript) => {
        setVoiceTranscript(transcript);
        setIsListening(false);

        // Match transcript to answer
        const lowerTranscript = transcript.toLowerCase();
        let matchedIndex = -1;

        // Try to match option number (1, 2, 3, 4)
        if (lowerTranscript.includes('one') || lowerTranscript.includes('1')) matchedIndex = 0;
        else if (lowerTranscript.includes('two') || lowerTranscript.includes('2')) matchedIndex = 1;
        else if (lowerTranscript.includes('three') || lowerTranscript.includes('3')) matchedIndex = 2;
        else if (lowerTranscript.includes('four') || lowerTranscript.includes('4')) matchedIndex = 3;
        
        // Try to match answer text
        if (matchedIndex === -1) {
          currentQuiz.options.forEach((option, index) => {
            if (lowerTranscript.includes(option.toLowerCase())) {
              matchedIndex = index;
            }
          });
        }

        if (matchedIndex !== -1) {
          handleAnswerClick(matchedIndex);
        } else {
          voiceRecognition.speakText('Could not understand your answer. Please try again.');
        }
      },
      (error) => {
        console.error('Voice recognition error:', error);
        setIsListening(false);
        voiceRecognition.speakText('Voice recognition failed. Please try again.');
      }
    );
  };

  if (!currentQuiz) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600">No questions available for this difficulty level.</p>
          <button onClick={onBack} className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg">
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-3xl mx-auto">
        <button
          onClick={onBack}
          className="mb-6 px-4 py-2 bg-white rounded-lg shadow hover:shadow-md transition-all"
        >
          ← Back to Subjects
        </button>

        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-800">{selectedSubject}</h3>
              <p className="text-gray-500">Class {selectedClass} • <span className="capitalize">{difficulty}</span> Mode</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-indigo-600">{score}</div>
              <div className="text-sm text-gray-500">Score</div>
            </div>
          </div>

          {/* Voice Controls */}
          <VoiceQuizControls
            isVoiceMode={isVoiceMode}
            onToggleVoice={() => setIsVoiceMode(!isVoiceMode)}
            isListening={isListening}
            onStartListening={handleVoiceAnswer}
          />

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Question {currentQuestion + 1} of {questions.length}</span>
              <span>{Math.round((currentQuestion / questions.length) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(currentQuestion / questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Voice Transcript */}
          {voiceTranscript && (
            <div className="mb-4 p-3 bg-purple-50 border border-purple-200 rounded-lg">
              <p className="text-sm text-purple-800">
                <strong>You said:</strong> {voiceTranscript}
              </p>
            </div>
          )}

          {/* Question */}
          <div className="mb-8">
            <h4 className="text-xl font-semibold text-gray-800 mb-6">{currentQuiz.question}</h4>
            
            <div className="space-y-3">
              {currentQuiz.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect = index === currentQuiz.correct;
                const showResult = selectedAnswer !== null;

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswerClick(index)}
                    disabled={selectedAnswer !== null}
                    className={`w-full p-4 rounded-lg text-left transition-all duration-200 ${
                      showResult
                        ? isCorrect
                          ? 'bg-green-100 border-2 border-green-500'
                          : isSelected
                          ? 'bg-red-100 border-2 border-red-500'
                          : 'bg-gray-50 border-2 border-gray-200'
                        : 'bg-gray-50 border-2 border-gray-200 hover:border-indigo-500 hover:bg-indigo-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">
                        <span className="text-gray-500 mr-2">{index + 1}.</span>
                        {option}
                      </span>
                      {showResult && isCorrect && <CheckCircle className="w-6 h-6 text-green-600" />}
                      {showResult && isSelected && !isCorrect && <XCircle className="w-6 h-6 text-red-600" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizPage;