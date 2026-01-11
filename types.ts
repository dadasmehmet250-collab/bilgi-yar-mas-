
export enum RoundType {
  INTRO = 'INTRO',
  RAPID_FIRE = 'RAPID_FIRE',
  TEAM_SELECT = 'TEAM_SELECT',
  BUZZER = 'BUZZER',
  RISK_IT = 'RISK_IT',
  FINALE = 'FINALE'
}

export interface Question {
  id: string;
  category: string;
  text: string;
  options: string[];
  correctAnswer: string;
  points: number;
  difficulty: 'Kolay' | 'Orta' | 'Zor';
  explanation?: string;
}

export interface Team {
  id: string;
  name: string;
  color: string;
  emoji: string;
  scores: {
    [key in RoundType]?: number;
  };
  totalScore: number;
}

export interface RoundConfig {
  type: RoundType;
  title: string;
  description: string;
  hostScript: string;
  timePerQuestion: number;
  pointsPerCorrect: number;
  penaltyPerWrong: number;
}
