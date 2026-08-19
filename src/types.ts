export type EraType =
  | 'prehistory'
  | 'ancient'
  | 'antiquity'
  | 'middle_ages'
  | 'early_modern'
  | 'modern'
  | 'contemporary';

export type CategoryType =
  | 'Культура'
  | 'Наука и техника'
  | 'Политика и войны'
  | 'География'
  | 'Искусство'
  | 'Космос'
  | 'Религия и мысль';

export interface ChronologyStep {
  time: string;
  detail: string;
}

export interface QuoteInfo {
  text: string;
  author: string;
  context?: string;
}

export interface PrimarySource {
  title: string;
  excerpt: string;
  source: string;
}

export interface TriviaQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface KeyFigure {
  name: string;
  role: string;
}

export interface LawDetail {
  title?: string; // Название закона
  lawName?: string; // Название закона (альтернативный формат)
  adoptedBy: string; // Кем принят закон (монарх, сенат, конвент, парламент, вече)
  yearAdopted: string; // Год принятия
  jurisdiction: string; // Государство / территория юрисдикции
  keyArticles: string[]; // Основные статьи, принципы и нормы
  impact: string; // Влияние на правовую систему и общество
  significance: string; // Историческое значение
}

export interface WarDetail {
  warName: string;
  period: string; // Годы войны / кампании
  belligerents: (string | { faction: string; leaders: string[] })[]; // Противоборствующие стороны и полководцы
  casusBelli?: string; // Повод к войне / причины
  turningPoints: string[]; // Ключевые битвы и поворотные моменты
  peaceTreatyOrOutcome: string; // Итог, мирный трактат или капитуляция
  geopoliticalConsequences: string; // Геополитические изменения
}

export interface PoliticsDetail {
  stateSystem: string; // Форма правления (Республика, Монархия, Демократия...)
  rulingDynastyOrLeaders: string; // Правящие династии / институты власти
  keyReforms: string[]; // Ключевые государственные реформы
  diplomacyAndTreaties?: string[]; // Дипломатия, союзы, пакты
  ideologyOrPhilosophy?: string; // Политическая доктрина / идеология
}

export interface CivilizationDetail {
  civilizationName: string; // Название цивилизации / державы
  centersAndCapitals: string; // Главные столицы и метрополии
  socioEconomicStructure: string; // Социально-экономический строй, сословия
  developmentStages: string[]; // Этапы развития и эволюции
  majorContributions: string[]; // Вклад в мировую культуру и институты
}

export interface DeepDiveSection {
  title: string; // Название раздела глубокого обзора
  content: string; // Несколько абзацев (через \n\n)
}

export interface TimelineEvent {
  id: string;
  year: number; // Negative for BCE, positive for CE
  yearDisplay: string;
  era: EraType;
  eraName: string;
  title: string;
  category: string | CategoryType;
  description: string;
  background: string;
  narrative?: string;
  chronology?: ChronologyStep[];
  consequences: string;
  culturalImpact?: string;
  keyFigures: (string | KeyFigure)[];
  fact: string;
  location: string;
  archaeology?: string;
  quote?: QuoteInfo;
  primarySources?: PrimarySource[];
  triviaQuiz?: TriviaQuiz;
  lawInfo?: LawDetail;
  warInfo?: WarDetail;
  politicsInfo?: PoliticsDetail;
  civilizationInfo?: CivilizationDetail;
  deepDive?: DeepDiveSection[];
  relatedEventIds?: string[];
  tags?: string[];
}

export interface EraInfo {
  id: EraType;
  name: string;
  period: string;
  summary: string;
  keyThemes: string[];
  breakthroughs: string[];
  civilizations: string[];
  color: string;
}
