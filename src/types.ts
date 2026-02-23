
export enum Element {
  Metal = '金',
  Wood = '木',
  Water = '水',
  Fire = '火',
  Earth = '土',
}

export interface Option {
  text: string;
  element: Element;
  impact: number;
}

export interface Question {
  id: number;
  text: string;
  options: Option[];
}

export interface CityRecommendation {
  type: 'primary' | 'secondary' | 'alternative';
  name: string;
  reason: string;
}

export interface PersonalityPoint {
  text: string;
  emoji: string;
}

export interface DetailedResult {
  title: string;
  elementAnalysis: string;
  personalityAnalysis: {
    points: PersonalityPoint[];
    summary: string;
  };
  recommendations: CityRecommendation[];
}

export type Scores = Record<Element, number>;
