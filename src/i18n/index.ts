import { EraInfo, TimelineEvent } from '../types';
import { TIMELINE_EVENTS, ERAS_INFO } from '../data/timelineEvents';
import { EN_PREHISTORY } from './en/prehistory';
import { EN_ANCIENT } from './en/ancient';
import { EN_ANTIQUITY } from './en/antiquity';
import { EN_MIDDLE_AGES } from './en/middleAges';
import { EN_EARLY_MODERN } from './en/earlyModern';
import { EN_MODERN } from './en/modern';
import { EN_CONTEMPORARY } from './en/contemporary';

export type Lang = 'ru' | 'en';

const EN_EVENTS: Record<string, Partial<TimelineEvent>> = {
  ...EN_PREHISTORY,
  ...EN_ANCIENT,
  ...EN_ANTIQUITY,
  ...EN_MIDDLE_AGES,
  ...EN_EARLY_MODERN,
  ...EN_MODERN,
  ...EN_CONTEMPORARY,
};

export function getLocalizedEvent(ev: TimelineEvent, lang: Lang): TimelineEvent {
  if (lang === 'ru') return ev;
  const patch = EN_EVENTS[ev.id];
  if (!patch) return ev;
  return { ...ev, ...patch };
}

export function getLocalizedEvents(lang: Lang): TimelineEvent[] {
  return TIMELINE_EVENTS.map((e) => getLocalizedEvent(e, lang));
}

export function getLocalizedEraInfo(lang: Lang): Record<string, EraInfo> {
  if (lang === 'ru') return ERAS_INFO;
  return EN_ERAS_INFO;
}

export function getLocalizedRelatedEvents(
  event: TimelineEvent,
  allLocalized: TimelineEvent[]
): TimelineEvent[] {
  if (event.relatedEventIds && event.relatedEventIds.length > 0) {
    return event.relatedEventIds
      .map((id) => allLocalized.find((e) => e.id === id))
      .filter((e): e is TimelineEvent => Boolean(e));
  }
  const currentIndex = allLocalized.findIndex((e) => e.id === event.id);
  const related: TimelineEvent[] = [];
  if (currentIndex > 0) related.push(allLocalized[currentIndex - 1]);
  if (currentIndex < allLocalized.length - 1) related.push(allLocalized[currentIndex + 1]);
  return related;
}

export const EN_ERAS_INFO: Record<string, EraInfo> = {
  prehistory: {
    id: 'prehistory',
    name: 'Prehistory and the Dawn of Humanity',
    period: 'c. 2.5 million BCE – c. 3000 BCE',
    summary:
      'The longest chapter in human history, covering the biological and cultural evolution of hominins: from the first Oldowan stone tools and the mastery of fire to the cognitive revolution of Homo sapiens, the birth of art and the Neolithic revolution — the shift from foraging (hunting and gathering) to producing economies (farming and herding).',
    keyThemes: [
      'Anthropogenesis and the spread of hominins across the planet',
      'Mastery of fire, creation of the first tools and hunting implements',
      'The birth of language, mythology, shamanism and cave art',
      'The Neolithic revolution: domestication of plants and animals, emergence of the first permanent settlements',
    ],
    breakthroughs: [
      'Stone tools and flint knapping',
      'Artificial fire and culinary heat treatment',
      'Domestication of wheat, rice, sheep, goats and cattle',
      'Invention of the potter’s wheel, weaving and the wheel',
    ],
    civilizations: ['Oldowan culture', 'Acheulean culture', 'Aurignacian culture', 'Natufian culture', 'Çatalhöyük culture'],
    color: '#8b5cf6',
  },
  ancient: {
    id: 'ancient',
    name: 'The Ancient World and the First Civilizations',
    period: 'c. 3500 BCE – c. 800 BCE',
    summary:
      'The era of the first states in the great river valleys (Tigris, Euphrates, Nile, Indus, Yellow River). The invention of writing (cuneiform and hieroglyphs), monumental architecture (pyramids and ziggurats), the drafting of the first law codes, irrigation systems, and the transition from the Bronze Age to the Iron Age.',
    keyThemes: [
      'Invention of cuneiform and hieroglyphic writing',
      'Formation of centralized states and dynasties',
      'Construction of colossal temple and funerary complexes',
      'Codification of law and justice (Code of Hammurabi)',
    ],
    breakthroughs: [
      'Sumerian cuneiform and Egyptian hieroglyphs',
      'Bronze and iron metallurgy',
      'Mathematics, solar and lunar calendars, astronomy',
      'Irrigation canals, geometry and monumental stone architecture',
    ],
    civilizations: ['Sumer and Akkad', 'Ancient Egypt', 'Babylonia and Assyria', 'Indus (Harappan) civilization', 'Shang dynasty (China)', 'Minoan civilization (Crete)'],
    color: '#eab308',
  },
  antiquity: {
    id: 'antiquity',
    name: 'Antiquity and the Classical Empires',
    period: 'c. 800 BCE – 476 CE',
    summary:
      'The golden age of the Mediterranean classical world — Ancient Greece and Rome — alongside the great empires of the East (the Achaemenid Empire, the Maurya Empire in India, the Qin and Han empires in China). The foundations of democracy, philosophy, drama, Roman law, classical architecture and the rise of world religions.',
    keyThemes: [
      'The Greek polis, Athenian democracy and the Spartan system',
      'Hellenism and the campaigns of Alexander the Great',
      'The rise of Rome: from republic to mighty empire',
      'The Axial Age: the birth of philosophy (Socrates, Plato, Aristotle, Confucius, Buddha)',
    ],
    breakthroughs: [
      'Roman law and the institutions of citizenship',
      'Classical logic, Euclidean geometry, Archimedean mechanics',
      'Roman concrete, arches, domes and grand aqueducts',
      'The Great Silk Road and the invention of paper in China',
    ],
    civilizations: ['Ancient Greece (Athens, Sparta)', 'Persian Achaemenid Empire', 'Roman Republic and Roman Empire', 'Maurya Empire', 'Han Empire'],
    color: '#3b82f6',
  },
  middle_ages: {
    id: 'middle_ages',
    name: 'The Middle Ages and the Feudal World',
    period: '476 CE – 1453 CE',
    summary:
      'A millennium of profound religious, political and social transformation: the fall of the Western Roman Empire, the flowering of Byzantium, the rise of Islam and the Arab Caliphate, the Viking age, the Crusades, the formation of feudal monarchies in Europe, the rise of Kievan Rus and the vast Mongol Empire of Genghis Khan.',
    keyThemes: [
      'Christianization of Europe and the spread of Islam',
      'The feudal system, knightly culture and guild corporations',
      'The Byzantine Empire as a bridge between antiquity and the Middle Ages',
      'The Mongol conquests and trans-Eurasian trade',
    ],
    breakthroughs: [
      'Gothic architecture and the pointed vaults of cathedrals',
      'Founding of the first European universities (Bologna, Oxford, the Sorbonne)',
      'Arab algebra, optics and medicine (Ibn Sina / Avicenna)',
      'Mechanical clocks, the compass, gunpowder and windmills',
    ],
    civilizations: ['Byzantine Empire', 'Arab Caliphate', 'Frankish Empire of Charlemagne', 'Kievan Rus', 'Mongol Empire', 'Holy Roman Empire'],
    color: '#10b981',
  },
  early_modern: {
    id: 'early_modern',
    name: 'Early Modern Era: Renaissance and the Age of Discovery',
    period: '1453 CE – 1789 CE',
    summary:
      'The age of Renaissance titans, the fall of Constantinople, Gutenberg’s printing press, Columbus’ discovery of the New World, Martin Luther’s Reformation and the first Scientific Revolution (Copernicus, Galileo, Newton) that laid the foundations of modern rational natural science.',
    keyThemes: [
      'Humanism and the aesthetic triumph of the Renaissance',
      'The Age of Discovery and the dawn of globalized trade',
      'Reformation, Counter-Reformation and the rise of sovereign nation-states',
      'The Scientific Revolution and the Enlightenment (Voltaire, Rousseau, Kant)',
    ],
    breakthroughs: [
      'The printing press with movable type',
      'The telescope, microscope and calculus',
      'The laws of universal gravitation and Newtonian classical mechanics',
      'The heliocentric model of the universe',
    ],
    civilizations: ['Italian city-republics (Florence, Venice)', 'Spanish and Portuguese colonial empires', 'Ottoman Empire', 'Tsardom of Russia and the empire of Peter the Great', 'Kingdom of France and the British Empire'],
    color: '#f97316',
  },
  modern: {
    id: 'modern',
    name: 'The Modern Era and the Industrial Age',
    period: '1789 CE – 1914 CE',
    summary:
      'The century of great political revolutions (the French Revolution, the American War of Independence), the Industrial Revolution, steam engines, railways and electricity, the flowering of classical literature and music, and fundamental discoveries in chemistry and evolutionary biology.',
    keyThemes: [
      'The fall of absolutism and the triumph of human rights and constitutionalism',
      'The Industrial Revolution, factory production and urbanization',
      'The Napoleonic Wars and the redrawing of the world political map',
      'Formation of modern scientific disciplines: thermodynamics, electromagnetism, genetics',
    ],
    breakthroughs: [
      'James Watt’s steam engine and steam locomotives',
      'Telegraph, telephone and radio',
      'Mendeleev’s periodic table of chemical elements',
      'Darwin’s theory of evolution and Maxwell’s theory of the electromagnetic field',
    ],
    civilizations: ['British Empire (Victorian era)', 'Russian Empire', 'French Republic', 'United States of America', 'German Empire', 'Japanese Empire (Meiji era)'],
    color: '#ef4444',
  },
  contemporary: {
    id: 'contemporary',
    name: 'The Contemporary Age: the Atomic Era, Space and the Digital Age',
    period: '1914 CE – present',
    summary:
      'The turbulent 20th and 21st centuries, marked by two world wars, the collapse of colonial empires, the splitting of the atom, humanity’s first steps into space and onto the Moon, the creation of the Internet, the decoding of the human genome and the dawn of generative artificial intelligence.',
    keyThemes: [
      'World War I and World War II, the League of Nations and the UN',
      'The Cold War, nuclear deterrence and the collapse of colonialism',
      'The Space Race and the Moon landing',
      'The information revolution, the Internet and the age of artificial intelligence',
    ],
    breakthroughs: [
      'Antibiotics (penicillin) and molecular genetics (the DNA double helix)',
      'Nuclear energy and quantum mechanics',
      'Spaceflight, orbital stations and the James Webb / Hubble telescopes',
      'Microprocessors, the global Internet and neural-network artificial intelligence',
    ],
    civilizations: ['UN and the global community', 'USSR / Russian Federation', 'United States of America', 'European Union', 'People’s Republic of China', 'India and the Asia-Pacific countries'],
    color: '#06b6d4',
  },
};

export interface UIStrings {
  brand: string;
  tabTimeline: string;
  tabEncyclopedia: string;
  tabEras: string;
  tabQuiz: string;
  tabTimelineShort: string;
  tabEncyclopediaShort: string;
  tabErasShort: string;
  tabQuizShort: string;
  searchPlaceholder: string;
  zoomOut: string;
  zoomIn: string;
  eraLabel: string;
  categoryLabel: string;
  noResults: string;
  openDossier: string;
  prevEventTitle: string;
  nextEventTitle: string;
  chronicleTitle: string;
  chronicleFound: (n: number) => string;
  more: string;
  erasTitle: string;
  erasSubtitle: string;
  eventsOnTimeline: (n: number) => string;
  keyProcesses: string;
  breakthroughsLabel: string;
  centers: string;
  quizProgress: (cur: number, total: number) => string;
  quizScoreLabel: string;
  quizExplanation: string;
  quizNext: string;
  quizFinish: string;
  quizDone: string;
  quizResult: (score: number, total: number) => string;
  quizRestart: string;
  modalOf: (cur: number, total: number) => string;
  fontNormal: string;
  fontLarge: string;
  copySummary: string;
  copied: string;
  share: string;
  close: string;
  tabNarrative: string;
  tabConsequences: string;
  tabSources: string;
  tabFigures: string;
  tabQuizLabel: string;
  overview: string;
  backgroundTitle: string;
  narrativeTitle: string;
  chronologyTitle: string;
  deepDiveTitle: string;
  deepDiveSubtitle: string;
  globalConsequences: string;
  culturalLegacy: string;
  historicalFact: string;
  primaryDocs: string;
  source: string;
  historicalQuote: string;
  archaeology: string;
  keyFigures: string;
  geography: string;
  historyQuiz: string;
  quizExplanationLabel: string;
  relatedTitle: string;
  goToEvent: string;
  previous: string;
  back: string;
  next: string;
  forward: string;
  useArrows: string;
  copySectionQuote: string;
  copySectionDescription: string;
  copySectionBackground: string;
  copySectionConsequences: string;
  copySectionFact: string;
}

export const UI: Record<Lang, UIStrings> = {
  ru: {
    brand: 'Хронограф человечества',
    tabTimeline: 'Шкала времени',
    tabEncyclopedia: 'Энциклопедия',
    tabEras: 'Эпохи',
    tabQuiz: 'Викторина',
    tabTimelineShort: 'Шкала',
    tabEncyclopediaShort: 'Энциклопедия',
    tabErasShort: 'Эпохи',
    tabQuizShort: 'Тест',
    searchPlaceholder: 'Поиск вех, фактов, персон...',
    zoomOut: 'Уменьшить масштаб (-)',
    zoomIn: 'Увеличить масштаб (+)',
    eraLabel: 'Эпоха:',
    categoryLabel: 'Сфера:',
    noResults: 'По заданным критериям события не найдены. Попробуйте сбросить фильтры поиска.',
    openDossier: 'Читать полное досье',
    prevEventTitle: 'Предыдущее событие (←)',
    nextEventTitle: 'Следующее событие (→)',
    chronicleTitle: 'Всемирная летопись событий',
    chronicleFound: (n) => `Найдено ${n} исторических вех`,
    more: 'Подробнее',
    erasTitle: 'Эпохи человеческой цивилизации',
    erasSubtitle:
      'Глубокий обзор 7 фундаментальных исторических эпох, их технологических прорывов и культурных революций.',
    eventsOnTimeline: (n) => `События на шкале (${n})`,
    keyProcesses: 'Ключевые процессы',
    breakthroughsLabel: 'Технологические прорывы',
    centers: 'Центры и культуры:',
    quizProgress: (cur, total) => `Вопрос ${cur} из ${total}`,
    quizScoreLabel: 'Счет:',
    quizExplanation: 'Пояснение:',
    quizNext: 'Следующий вопрос',
    quizFinish: 'Завершить викторину',
    quizDone: 'Викторина пройдена!',
    quizResult: (score, total) => `Вы правильно ответили на ${score} из ${total} вопросов.`,
    quizRestart: 'Пройти заново',
    modalOf: (cur, total) => `${cur} из ${total} событий`,
    fontNormal: 'Обычный шрифт',
    fontLarge: 'Крупный шрифт',
    copySummary: 'Скопировать краткую выжимку',
    copied: 'Скопировано',
    share: 'Поделиться',
    close: 'Закрыть (Esc)',
    tabNarrative: 'История и хроника',
    tabConsequences: 'Последствия и влияние',
    tabSources: 'Первоисточники и цитаты',
    tabFigures: 'Личности и география',
    tabQuizLabel: 'Проверка знаний',
    overview: 'Краткий обзор',
    backgroundTitle: 'Исторический контекст и предпосылки',
    narrativeTitle: 'Развернутый ход событий',
    chronologyTitle: 'Поэтапная хронология вехи',
    deepDiveTitle: 'Глубокий обзор',
    deepDiveSubtitle: 'Подробное исследование события',
    globalConsequences: 'Глобальные цивилизационные последствия',
    culturalLegacy: 'Культурное и научное наследие',
    historicalFact: 'Исторический факт',
    primaryDocs: 'Фрагменты исторических документов и хроник',
    source: 'Источник:',
    historicalQuote: 'Историческая цитата',
    archaeology: 'Археологические памятники и музейные коллекции',
    keyFigures: 'Ключевые исторические личности',
    geography: 'Географическая локализация',
    historyQuiz: 'Историческая викторина',
    quizExplanationLabel: 'Пояснение к вопросу:',
    relatedTitle: 'Связанные исторические вехи',
    goToEvent: 'Перейти к событию',
    previous: 'Предыдущее:',
    back: 'Назад',
    next: 'Следующее:',
    forward: 'Вперед',
    useArrows: 'Используйте ← и → для переключения событий',
    copySectionQuote: 'Цитата:',
    copySectionDescription: 'Описание:',
    copySectionBackground: 'Предпосылки:',
    copySectionConsequences: 'Последствия:',
    copySectionFact: 'Факт:',
  },
  en: {
    brand: 'Chronicle of Humankind',
    tabTimeline: 'Timeline',
    tabEncyclopedia: 'Encyclopedia',
    tabEras: 'Eras',
    tabQuiz: 'Quiz',
    tabTimelineShort: 'Timeline',
    tabEncyclopediaShort: 'Encyclopedia',
    tabErasShort: 'Eras',
    tabQuizShort: 'Quiz',
    searchPlaceholder: 'Search events, facts, people...',
    zoomOut: 'Zoom out (-)',
    zoomIn: 'Zoom in (+)',
    eraLabel: 'Era:',
    categoryLabel: 'Field:',
    noResults: 'No events match the selected criteria. Try resetting the search filters.',
    openDossier: 'Read full dossier',
    prevEventTitle: 'Previous event (←)',
    nextEventTitle: 'Next event (→)',
    chronicleTitle: 'World Chronicle of Events',
    chronicleFound: (n) => `Found ${n} historical milestones`,
    more: 'More',
    erasTitle: 'Eras of Human Civilization',
    erasSubtitle:
      'An in-depth look at 7 fundamental historical eras, their technological breakthroughs and cultural revolutions.',
    eventsOnTimeline: (n) => `Events on timeline (${n})`,
    keyProcesses: 'Key processes',
    breakthroughsLabel: 'Technological breakthroughs',
    centers: 'Centers & cultures:',
    quizProgress: (cur, total) => `Question ${cur} of ${total}`,
    quizScoreLabel: 'Score:',
    quizExplanation: 'Explanation:',
    quizNext: 'Next question',
    quizFinish: 'Finish quiz',
    quizDone: 'Quiz completed!',
    quizResult: (score, total) => `You answered ${score} of ${total} questions correctly.`,
    quizRestart: 'Try again',
    modalOf: (cur, total) => `${cur} of ${total} events`,
    fontNormal: 'Normal font',
    fontLarge: 'Large font',
    copySummary: 'Copy a short summary',
    copied: 'Copied',
    share: 'Share',
    close: 'Close (Esc)',
    tabNarrative: 'History & Chronicle',
    tabConsequences: 'Consequences & Impact',
    tabSources: 'Sources & Quotes',
    tabFigures: 'People & Geography',
    tabQuizLabel: 'Knowledge check',
    overview: 'Overview',
    backgroundTitle: 'Historical context & prerequisites',
    narrativeTitle: 'Detailed account',
    chronologyTitle: 'Step-by-step chronology',
    deepDiveTitle: 'Deep dive',
    deepDiveSubtitle: 'An in-depth study of the event',
    globalConsequences: 'Global civilizational consequences',
    culturalLegacy: 'Cultural & scientific legacy',
    historicalFact: 'Historical fact',
    primaryDocs: 'Excerpts from historical documents and chronicles',
    source: 'Source:',
    historicalQuote: 'Historical quote',
    archaeology: 'Archaeological sites & museum collections',
    keyFigures: 'Key historical figures',
    geography: 'Geographic location',
    historyQuiz: 'History quiz',
    quizExplanationLabel: 'Explanation:',
    relatedTitle: 'Related milestones',
    goToEvent: 'Go to event',
    previous: 'Previous:',
    back: 'Back',
    next: 'Next:',
    forward: 'Next',
    useArrows: 'Use ← and → to switch between events',
    copySectionQuote: 'Quote:',
    copySectionDescription: 'Description:',
    copySectionBackground: 'Background:',
    copySectionConsequences: 'Consequences:',
    copySectionFact: 'Fact:',
  },
};

export const ERA_LABELS: Record<Lang, Record<string, string>> = {
  ru: {
    all: 'Все эпохи',
    prehistory: 'Первобытный мир',
    ancient: 'Древний мир',
    antiquity: 'Античность',
    middle_ages: 'Средневековье',
    early_modern: 'Возрождение и открытия',
    modern: 'Новое время',
    contemporary: 'Новейшее время',
  },
  en: {
    all: 'All eras',
    prehistory: 'Prehistory',
    ancient: 'Ancient world',
    antiquity: 'Antiquity',
    middle_ages: 'Middle Ages',
    early_modern: 'Renaissance & discoveries',
    modern: 'Modern era',
    contemporary: 'Contemporary',
  },
};

export const CATEGORY_LABELS: Record<Lang, Record<string, string>> = {
  ru: {
    all: 'Все сферы',
    'Наука и техника': 'Наука и техника',
    'Политика и войны': 'Политика и войны',
    Культура: 'Культура',
    'Религия и мысль': 'Религия и мысль',
    География: 'География',
    Искусство: 'Искусство',
    Космос: 'Космос',
  },
  en: {
    all: 'All fields',
    'Наука и техника': 'Science & Technology',
    'Политика и войны': 'Politics & Wars',
    Культура: 'Culture',
    'Религия и мысль': 'Religion & Thought',
    География: 'Geography',
    Искусство: 'Art',
    Космос: 'Space',
  },
};
