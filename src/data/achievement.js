export const achievements = [
  {
    id: 'first_quiz',
    name: 'Getting Started',
    description: 'Complete your first quiz',
    icon: '🎯',
    requirement: { type: 'quizzes_completed', count: 1 }
  },
  {
    id: 'perfect_score',
    name: 'Perfectionist',
    description: 'Score 100% in any quiz',
    icon: '💯',
    requirement: { type: 'perfect_score', count: 1 }
  },
  {
    id: 'scholar',
    name: 'Scholar',
    description: 'Complete 10 quizzes',
    icon: '📚',
    requirement: { type: 'quizzes_completed', count: 10 }
  },
  {
    id: 'expert',
    name: 'Expert',
    description: 'Complete 25 quizzes',
    icon: '🎓',
    requirement: { type: 'quizzes_completed', count: 25 }
  },
  {
    id: 'master',
    name: 'Master',
    description: 'Complete 50 quizzes',
    icon: '👑',
    requirement: { type: 'quizzes_completed', count: 50 }
  },
  {
    id: 'math_wizard',
    name: 'Math Wizard',
    description: 'Score 100% in 5 Math quizzes',
    icon: '🔢',
    requirement: { type: 'subject_perfect', subject: 'Mathematics', count: 5 }
  },
  {
    id: 'science_guru',
    name: 'Science Guru',
    description: 'Score 100% in 5 Science quizzes',
    icon: '🔬',
    requirement: { type: 'subject_perfect', subject: 'Science', count: 5 }
  },
  {
    id: 'voice_master',
    name: 'Voice Master',
    description: 'Complete 5 quizzes using voice mode',
    icon: '🎤',
    requirement: { type: 'voice_quizzes', count: 5 }
  },
  {
    id: 'hard_mode_hero',
    name: 'Hard Mode Hero',
    description: 'Score 80%+ in 3 Hard difficulty quizzes',
    icon: '💪',
    requirement: { type: 'hard_mode_success', count: 3 }
  },
  {
    id: 'speed_demon',
    name: 'Speed Demon',
    description: 'Complete a quiz in under 2 minutes',
    icon: '⚡',
    requirement: { type: 'speed_quiz', time: 120 }
  }
];