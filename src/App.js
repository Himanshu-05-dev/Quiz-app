import React, { useState, useEffect } from 'react';
import ClassSelection from './components/ClassSelection';
import SubjectSelection from './components/SubjectSelection';
import QuizPage from './components/QuizPage';
import ScorePage from './components/ScorePage';
import AchievementModal from './components/AchievementModal';
import { AchievementTracker } from './utils/achievementTracker';
import './App.css';

function App() {
  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState('medium');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answeredQuestions, setAnsweredQuestions] = useState([]);
  const [isVoiceMode, setIsVoiceMode] = useState(false);
  const [newAchievement, setNewAchievement] = useState(null);
  const [quizStartTime, setQuizStartTime] = useState(null);
  const [achievementTracker] = useState(() => new AchievementTracker());

  const handleClassSelect = (classNum) => {
    setSelectedClass(classNum);
    setSelectedSubject(null);
    setSelectedDifficulty('medium');
    resetQuiz();
  };

  const handleSubjectSelect = (subject) => {
    setSelectedSubject(subject);
    resetQuiz();
  };

  const handleDifficultySelect = (difficulty) => {
    setSelectedDifficulty(difficulty);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setSelectedAnswer(null);
    setAnsweredQuestions([]);
    setQuizStartTime(Date.now());
  };

  const restartQuiz = () => {
    resetQuiz();
  };

  const handleQuizComplete = (finalScore, totalQuestions) => {
    const timeInSeconds = Math.floor((Date.now() - quizStartTime) / 1000);
    
    const newAchievements = achievementTracker.recordQuizCompletion({
      score: finalScore,
      total: totalQuestions,
      subject: selectedSubject,
      difficulty: selectedDifficulty,
      isVoiceMode: isVoiceMode,
      timeInSeconds: timeInSeconds
    });

    if (newAchievements.length > 0) {
      setNewAchievement(newAchievements[0]);
    }
  };

  const goBack = () => {
    if (showScore || selectedSubject) {
      setSelectedSubject(null);
      resetQuiz();
    } else {
      setSelectedClass(null);
    }
  };

  if (!selectedClass) {
    return (
      <ClassSelection 
        onClassSelect={handleClassSelect}
        achievementTracker={achievementTracker}
      />
    );
  }

  if (!selectedSubject) {
    return (
      <SubjectSelection
        selectedClass={selectedClass}
        onSubjectSelect={handleSubjectSelect}
        onBack={goBack}
        selectedDifficulty={selectedDifficulty}
        onDifficultySelect={handleDifficultySelect}
      />
    );
  }

  if (showScore) {
    return (
      <>
        <ScorePage
          score={score}
          selectedSubject={selectedSubject}
          selectedClass={selectedClass}
          difficulty={selectedDifficulty}
          onRestart={restartQuiz}
          onBack={goBack}
          achievementTracker={achievementTracker}
        />
        {newAchievement && (
          <AchievementModal
            achievement={newAchievement}
            onClose={() => setNewAchievement(null)}
          />
        )}
      </>
    );
  }

  return (
    <>
      <QuizPage
        selectedClass={selectedClass}
        selectedSubject={selectedSubject}
        difficulty={selectedDifficulty}
        currentQuestion={currentQuestion}
        setCurrentQuestion={setCurrentQuestion}
        score={score}
        setScore={setScore}
        showScore={showScore}
        setShowScore={setShowScore}
        selectedAnswer={selectedAnswer}
        setSelectedAnswer={setSelectedAnswer}
        answeredQuestions={answeredQuestions}
        setAnsweredQuestions={setAnsweredQuestions}
        onBack={goBack}
        isVoiceMode={isVoiceMode}
        setIsVoiceMode={setIsVoiceMode}
        onQuizComplete={handleQuizComplete}
      />
      {newAchievement && (
        <AchievementModal
          achievement={newAchievement}
          onClose={() => setNewAchievement(null)}
        />
      )}
    </>
  );
}

export default App;