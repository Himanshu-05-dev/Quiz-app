import {achievements} from "../data/achievement.js"

export class AchievementTracker {
  constructor() {
    this.stats = this.loadStats();
  }

  loadStats() {
    const saved = localStorage.getItem('quizStats');
    return saved ? JSON.parse(saved) : {
      quizzes_completed: 0,
      perfect_scores: 0,
      subject_perfects: {},
      voice_quizzes: 0,
      hard_mode_successes: 0,
      fastest_quiz: null,
      unlocked_achievements: []
    };
  }

  saveStats() {
    localStorage.setItem('quizStats', JSON.stringify(this.stats));
  }

  recordQuizCompletion(data) {
    const { score, total, subject, difficulty, isVoiceMode, timeInSeconds } = data;
    const percentage = (score / total) * 100;

   
    this.stats.quizzes_completed++;

    if (percentage === 100) {
      this.stats.perfect_scores++;
      
      if (!this.stats.subject_perfects[subject]) {
        this.stats.subject_perfects[subject] = 0;
      }
      this.stats.subject_perfects[subject]++;
    }


    if (isVoiceMode) {
      this.stats.voice_quizzes++;
    }

   
    if (difficulty === 'hard' && percentage >= 80) {
      this.stats.hard_mode_successes++;
    }

   
    if (!this.stats.fastest_quiz || timeInSeconds < this.stats.fastest_quiz) {
      this.stats.fastest_quiz = timeInSeconds;
    }

    this.saveStats();
    return this.checkNewAchievements();
  }

  checkNewAchievements() {
    
    const newAchievements = [];

    achievements.forEach(achievement => {
   
      if (this.stats.unlocked_achievements.includes(achievement.id)) {
        return;
      }

      let unlocked = false;
      const req = achievement.requirement;

      switch (req.type) {
        case 'quizzes_completed':
          unlocked = this.stats.quizzes_completed >= req.count;
          break;
        case 'perfect_score':
          unlocked = this.stats.perfect_scores >= req.count;
          break;
        case 'subject_perfect':
          unlocked = (this.stats.subject_perfects[req.subject] || 0) >= req.count;
          break;
        case 'voice_quizzes':
          unlocked = this.stats.voice_quizzes >= req.count;
          break;
        case 'hard_mode_success':
          unlocked = this.stats.hard_mode_successes >= req.count;
          break;
        case 'speed_quiz':
          unlocked = this.stats.fastest_quiz && this.stats.fastest_quiz <= req.time;
          break;
        default:
          unlocked = false;
      }

      if (unlocked) {
        this.stats.unlocked_achievements.push(achievement.id);
        newAchievements.push(achievement);
      }
    });

    if (newAchievements.length > 0) {
      this.saveStats();
    }

    return newAchievements;
  }

  getUnlockedAchievements() {
    
    return achievements.filter(a => 
      this.stats.unlocked_achievements.includes(a.id)
    );
  }

  getStats() {
    return this.stats;
  }
}