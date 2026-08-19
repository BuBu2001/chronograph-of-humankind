import React, { useState, useEffect } from 'react';
import { TimelineEvent } from '../data/timelineEvents';
import { Lang, UI, getLocalizedRelatedEvents } from '../i18n';
import {
  X,
  MapPin,
  Calendar,
  Sparkles,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Share2,
  Check,
  Clock,
  Quote as QuoteIcon,
  Users,
  Landmark,
  Scale,
  Brain,
  FileText,
  Compass,
  ArrowRight,
  HelpCircle,
  Award,
  Layers
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FullscreenStoryModalProps {
  event: TimelineEvent | null;
  allEvents: TimelineEvent[];
  lang: Lang;
  onClose: () => void;
  onSelectEvent: (id: string) => void;
}

type TabType = 'narrative' | 'consequences' | 'sources' | 'figures' | 'quiz';

export const FullscreenStoryModal: React.FC<FullscreenStoryModalProps> = ({
  event,
  allEvents,
  lang,
  onClose,
  onSelectEvent,
}) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('narrative');
  const [fontSizeClass, setFontSizeClass] = useState<'text-base' | 'text-lg' | 'text-xl'>('text-base');
  const [quizSelectedOption, setQuizSelectedOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && event) {
        handlePrev();
      } else if (e.key === 'ArrowRight' && event) {
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [event, allEvents]);

  // Reset tab & quiz on event change
  useEffect(() => {
    setActiveTab('narrative');
    setQuizSelectedOption(null);
    setQuizSubmitted(false);
  }, [event?.id]);

  if (!event) return null;

  const currentIndex = allEvents.findIndex((e) => e.id === event.id);
  const prevEvent = currentIndex > 0 ? allEvents[currentIndex - 1] : null;
  const nextEvent = currentIndex < allEvents.length - 1 ? allEvents[currentIndex + 1] : null;
  const relatedEvents = getLocalizedRelatedEvents(event, allEvents);

  const handlePrev = () => {
    if (prevEvent) onSelectEvent(prevEvent.id);
  };

  const handleNext = () => {
    if (nextEvent) onSelectEvent(nextEvent.id);
  };

  const handleCopy = () => {
    const quoteText = event.quote
      ? `\n\n${UI[lang].copySectionQuote} "${event.quote.text}" — ${event.quote.author}`
      : '';
    const textToCopy = `📌 ${event.yearDisplay} — ${event.title}\n\n${UI[lang].copySectionDescription}\n${event.description}\n\n${UI[lang].copySectionBackground}\n${event.background}\n\n${UI[lang].copySectionConsequences}\n${event.consequences}\n\n${UI[lang].copySectionFact} ${event.fact}${quoteText}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleQuizOptionClick = (index: number) => {
    if (quizSubmitted) return;
    setQuizSelectedOption(index);
    setQuizSubmitted(true);
  };

  return (
    <AnimatePresence>
      <motion.div
        id="fullscreen-story-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-50 bg-white flex flex-col overflow-hidden"
      >
        <motion.div
          id="fullscreen-story-modal"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          className="relative w-full h-full bg-white text-black flex flex-col overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div
            id="modal-header"
            className="flex-shrink-0 px-6 py-4 border-b border-neutral-200 bg-neutral-50 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="px-3 py-1 bg-black text-white text-xs font-semibold rounded-full uppercase tracking-wider whitespace-nowrap">
                {event.eraName}
              </span>
              <span className="px-3 py-1 bg-neutral-200 text-neutral-800 text-xs font-medium rounded-full whitespace-nowrap">
                {event.category}
              </span>
              <span className="text-xs text-neutral-500 font-mono hidden md:inline">
                {UI[lang].modalOf(currentIndex + 1, allEvents.length)}
              </span>
            </div>

            {/* Header Controls */}
            <div className="flex items-center gap-2 flex-shrink-0">
              {/* Font Size controls */}
              <div className="hidden sm:flex items-center bg-white border border-neutral-300 rounded-lg p-0.5 text-xs">
                <button
                  id="font-size-sm"
                  title={UI[lang].fontNormal}
                  onClick={() => setFontSizeClass('text-base')}
                  className={`px-2 py-1 rounded font-medium ${
                    fontSizeClass === 'text-base' ? 'bg-black text-white' : 'text-neutral-600 hover:text-black'
                  }`}
                >
                  A
                </button>
                <button
                  id="font-size-md"
                  title={UI[lang].fontLarge}
                  onClick={() => setFontSizeClass('text-lg')}
                  className={`px-2 py-1 rounded font-medium ${
                    fontSizeClass === 'text-lg' ? 'bg-black text-white' : 'text-neutral-600 hover:text-black'
                  }`}
                >
                  A+
                </button>
              </div>

              {/* Share/Copy */}
              <button
                id="btn-copy-story"
                onClick={handleCopy}
                title={UI[lang].copySummary}
                className="p-2 text-neutral-600 hover:text-black hover:bg-neutral-200/60 rounded-lg transition flex items-center gap-1.5 text-xs font-medium"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
                <span className="hidden md:inline">{copied ? UI[lang].copied : UI[lang].share}</span>
              </button>

              {/* Close Button */}
              <button
                id="btn-close-story"
                onClick={onClose}
                title={UI[lang].close}
                className="p-2 text-neutral-600 hover:text-black hover:bg-neutral-200/60 rounded-lg transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Navigation Tabs */}
          <div
            id="modal-nav-tabs"
            className="flex-shrink-0 px-6 py-2 bg-white border-b border-neutral-200 flex items-center gap-2 overflow-x-auto"
          >
            <button
              id="tab-btn-narrative"
              onClick={() => setActiveTab('narrative')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition whitespace-nowrap ${
                activeTab === 'narrative'
                  ? 'bg-black text-white shadow-sm'
                  : 'text-neutral-600 hover:text-black hover:bg-neutral-100'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              {UI[lang].tabNarrative}
            </button>

            <button
              id="tab-btn-consequences"
              onClick={() => setActiveTab('consequences')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition whitespace-nowrap ${
                activeTab === 'consequences'
                  ? 'bg-black text-white shadow-sm'
                  : 'text-neutral-600 hover:text-black hover:bg-neutral-100'
              }`}
            >
              <Scale className="w-3.5 h-3.5" />
              {UI[lang].tabConsequences}
            </button>

            <button
              id="tab-btn-sources"
              onClick={() => setActiveTab('sources')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition whitespace-nowrap ${
                activeTab === 'sources'
                  ? 'bg-black text-white shadow-sm'
                  : 'text-neutral-600 hover:text-black hover:bg-neutral-100'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              {UI[lang].tabSources}
            </button>

            <button
              id="tab-btn-figures"
              onClick={() => setActiveTab('figures')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition whitespace-nowrap ${
                activeTab === 'figures'
                  ? 'bg-black text-white shadow-sm'
                  : 'text-neutral-600 hover:text-black hover:bg-neutral-100'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              {UI[lang].tabFigures}
            </button>

            {event.triviaQuiz && (
              <button
                id="tab-btn-quiz"
                onClick={() => setActiveTab('quiz')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition whitespace-nowrap ${
                  activeTab === 'quiz'
                    ? 'bg-amber-600 text-white shadow-sm'
                    : 'text-amber-700 bg-amber-50 hover:bg-amber-100'
                }`}
              >
                <HelpCircle className="w-3.5 h-3.5" />
                {UI[lang].tabQuizLabel}
              </button>
            )}
          </div>

          {/* Modal Scrollable Body */}
          <div
            id="modal-scrollable-content"
            className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-8"
          >
            {/* Title & Metadata Hero */}
            <div id="story-hero-section" className="space-y-3">
              <div className="flex items-center gap-3 text-sm font-semibold tracking-wide text-neutral-500">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4 text-black" />
                  <span className="font-mono text-black font-bold text-base">{event.yearDisplay}</span>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-black" />
                  <span>{event.location}</span>
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-900 leading-tight">
                {event.title}
              </h1>
            </div>

            {/* TAB 1: NARRATIVE & CHRONOLOGY */}
            {activeTab === 'narrative' && (
              <motion.div
                key="tab-narrative"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                {/* Main Overview */}
                <div className="bg-neutral-50 rounded-xl p-5 border border-neutral-200">
                  <h3 className="text-xs uppercase tracking-widest font-bold text-neutral-500 mb-2 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-black" /> {UI[lang].overview}
                  </h3>
                  <p className={`${fontSizeClass} text-neutral-900 leading-relaxed font-serif`}>
                    {event.description}
                  </p>
                </div>

                {/* Background / Prerequisites */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-700 flex items-center gap-2">
                    <Compass className="w-4 h-4 text-neutral-900" />
                    {UI[lang].backgroundTitle}
                  </h3>
                  <div className="p-5 bg-neutral-50/70 border-l-4 border-black rounded-r-xl">
                    <p className={`${fontSizeClass} text-neutral-800 leading-relaxed`}>
                      {event.background}
                    </p>
                  </div>
                </div>

                {/* Extended Narrative if available */}
                {event.narrative && (
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-700 flex items-center gap-2">
                      <FileText className="w-4 h-4 text-neutral-900" />
                      {UI[lang].narrativeTitle}
                    </h3>
                    <p className={`${fontSizeClass} text-neutral-800 leading-relaxed bg-white p-5 rounded-xl border border-neutral-200`}>
                      {event.narrative}
                    </p>
                  </div>
                )}

                {/* Step-by-Step Chronology */}
                {event.chronology && event.chronology.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-700 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-neutral-900" />
                      {UI[lang].chronologyTitle}
                    </h3>
                    <div className="relative pl-6 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-neutral-300">
                      {event.chronology.map((step, idx) => (
                        <div key={idx} className="relative group">
                          <div className="absolute -left-6 top-1.5 w-3.5 h-3.5 rounded-full bg-white border-2 border-black group-hover:bg-black transition" />
                          <div className="bg-neutral-50 hover:bg-neutral-100/80 p-3.5 rounded-xl border border-neutral-200 transition">
                            <span className="font-mono text-xs font-bold text-black block mb-1">
                              {step.time}
                            </span>
                            <p className="text-sm text-neutral-800 leading-relaxed">{step.detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Deep Dive */}
                {event.deepDive && event.deepDive.length > 0 && (
                  <div className="pt-2 space-y-8">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-neutral-900 text-white flex items-center justify-center flex-shrink-0">
                        <Layers className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-extrabold tracking-tight text-neutral-900">
                          {UI[lang].deepDiveTitle}
                        </h3>
                        <p className="text-xs text-neutral-500">
                          {UI[lang].deepDiveSubtitle}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-6">
                      {event.deepDive.map((section, idx) => (
                        <div key={idx} className="p-5 sm:p-6 rounded-xl border border-neutral-200 bg-neutral-50/60 space-y-3">
                          <div className="flex items-center gap-2">
                            <span className="w-6 h-6 rounded-full bg-neutral-900 text-white text-[11px] font-bold flex items-center justify-center flex-shrink-0">
                              {idx + 1}
                            </span>
                            <h4 className="font-bold text-sm sm:text-base text-neutral-900">
                              {section.title}
                            </h4>
                          </div>
                          <div className="space-y-3">
                            {section.content.split('\n\n').map((para, i) => (
                              <p
                                key={i}
                                className={`${fontSizeClass} text-neutral-800 leading-relaxed font-serif`}
                              >
                                {para}
                              </p>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* TAB 2: CONSEQUENCES & CULTURAL IMPACT */}
            {activeTab === 'consequences' && (
              <motion.div
                key="tab-consequences"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                {/* Global Consequences */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-700 flex items-center gap-2">
                    <Scale className="w-4 h-4 text-black" />
                    {UI[lang].globalConsequences}
                  </h3>
                  <div className="p-5 bg-neutral-50 rounded-xl border border-neutral-200">
                    <p className={`${fontSizeClass} text-neutral-900 leading-relaxed font-serif`}>
                      {event.consequences}
                    </p>
                  </div>
                </div>

                {/* Cultural Impact if available */}
                {event.culturalImpact && (
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-700 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-600" />
                      {UI[lang].culturalLegacy}
                    </h3>
                    <div className="p-5 bg-amber-50/50 border border-amber-200/80 rounded-xl">
                      <p className={`${fontSizeClass} text-neutral-800 leading-relaxed`}>
                        {event.culturalImpact}
                      </p>
                    </div>
                  </div>
                )}

                {/* Fascinating Fact / Curiosities */}
                <div className="p-5 bg-neutral-900 text-white rounded-xl shadow-md space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400">
                    <Sparkles className="w-4 h-4" /> {UI[lang].historicalFact}
                  </div>
                  <p className="text-sm sm:text-base text-neutral-200 leading-relaxed">
                    {event.fact}
                  </p>
                </div>
              </motion.div>
            )}

            {/* TAB 3: PRIMARY SOURCES & ARTIFACTS */}
            {activeTab === 'sources' && (
              <motion.div
                key="tab-sources"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                {/* Primary Sources Documents */}
                {event.primarySources && event.primarySources.length > 0 ? (
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-700 flex items-center gap-2">
                      <FileText className="w-4 h-4 text-black" />
                      {UI[lang].primaryDocs}
                    </h3>
                    <div className="space-y-4">
                      {event.primarySources.map((doc, idx) => (
                        <div key={idx} className="p-5 bg-neutral-50 rounded-xl border border-neutral-200 space-y-2">
                          <h4 className="font-bold text-sm text-neutral-900">{doc.title}</h4>
                          <blockquote className="italic text-neutral-800 text-sm leading-relaxed border-l-2 border-neutral-400 pl-3">
                            «{doc.excerpt}»
                          </blockquote>
                          <p className="text-xs text-neutral-500 font-mono pt-1">{UI[lang].source} {doc.source}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}

                {/* Quotes */}
                {event.quote && (
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-700 flex items-center gap-2">
                      <QuoteIcon className="w-4 h-4 text-black" />
                      {UI[lang].historicalQuote}
                    </h3>
                    <div className="p-5 bg-neutral-50 border border-neutral-200 rounded-xl space-y-2">
                      <p className="text-base sm:text-lg italic font-serif text-neutral-900 leading-relaxed">
                        «{event.quote.text}»
                      </p>
                      <div className="pt-2 flex items-center justify-between text-xs text-neutral-500 border-t border-neutral-200">
                        <span className="font-semibold text-neutral-800">— {event.quote.author}</span>
                        {event.quote.context && <span>{event.quote.context}</span>}
                      </div>
                    </div>
                  </div>
                )}

                {/* Archaeology / Museum details */}
                {event.archaeology && (
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-700 flex items-center gap-2">
                      <Landmark className="w-4 h-4 text-black" />
                      {UI[lang].archaeology}
                    </h3>
                    <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200 text-sm text-neutral-800 leading-relaxed">
                      {event.archaeology}
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* TAB 4: KEY FIGURES & GEOGRAPHY */}
            {activeTab === 'figures' && (
              <motion.div
                key="tab-figures"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                {/* Key Figures */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-700 flex items-center gap-2">
                    <Users className="w-4 h-4 text-black" />
                    {UI[lang].keyFigures}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {event.keyFigures.map((fig, idx) => {
                      const name = typeof fig === 'string' ? fig : fig.name;
                      const role = typeof fig === 'string' ? null : fig.role;
                      return (
                        <div
                          key={idx}
                          className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 flex items-start gap-3"
                        >
                          <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center flex-shrink-0 text-xs font-bold">
                            {idx + 1}
                          </div>
                          <div>
                            <h4 className="font-bold text-sm text-neutral-900">{name}</h4>
                            {role && <p className="text-xs text-neutral-600 mt-0.5">{role}</p>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Geography Info */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-700 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-black" />
                    {UI[lang].geography}
                  </h3>
                  <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200">
                    <p className="text-sm text-neutral-800 font-medium">{event.location}</p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 5: TRIVIA QUIZ */}
            {activeTab === 'quiz' && event.triviaQuiz && (
              <motion.div
                key="tab-quiz"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6 max-w-2xl mx-auto"
              >
                <div className="text-center space-y-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-900 rounded-full text-xs font-bold uppercase tracking-wider">
                    <Brain className="w-3.5 h-3.5" /> {UI[lang].historyQuiz}
                  </span>
                  <h3 className="text-lg font-bold text-neutral-900">
                    {event.triviaQuiz.question}
                  </h3>
                </div>

                <div className="space-y-2.5">
                  {event.triviaQuiz.options.map((option, idx) => {
                    const isSelected = quizSelectedOption === idx;
                    const isCorrect = idx === event.triviaQuiz!.correctIndex;
                    let btnStyle = 'bg-neutral-50 border-neutral-200 hover:bg-neutral-100 text-neutral-800';

                    if (quizSubmitted) {
                      if (isCorrect) {
                        btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold ring-2 ring-emerald-500/20';
                      } else if (isSelected && !isCorrect) {
                        btnStyle = 'bg-rose-50 border-rose-500 text-rose-950';
                      } else {
                        btnStyle = 'bg-neutral-50 border-neutral-200 text-neutral-400 opacity-60';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleQuizOptionClick(idx)}
                        disabled={quizSubmitted}
                        className={`w-full text-left p-4 rounded-xl border transition flex items-center justify-between text-sm ${btnStyle}`}
                      >
                        <span>{option}</span>
                        {quizSubmitted && isCorrect && <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation Reveal */}
                {quizSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-neutral-50 border border-neutral-200 rounded-xl space-y-1.5"
                  >
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-800">
                      <Award className="w-4 h-4 text-amber-600" />
                      {UI[lang].quizExplanationLabel}
                    </div>
                    <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                      {event.triviaQuiz.explanation}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* Related Events Section */}
            {relatedEvents.length > 0 && (
              <div className="pt-6 border-t border-neutral-200 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-black" /> {UI[lang].relatedTitle}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {relatedEvents.map((rel) => (
                    <button
                      key={rel.id}
                      onClick={() => onSelectEvent(rel.id)}
                      className="text-left p-3.5 rounded-xl bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 transition group flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-xs font-mono font-bold text-neutral-500 block mb-0.5">
                          {rel.yearDisplay} • {rel.eraName}
                        </span>
                        <h5 className="text-xs sm:text-sm font-bold text-neutral-900 group-hover:text-black transition line-clamp-1">
                          {rel.title}
                        </h5>
                      </div>
                      <span className="text-[11px] text-neutral-500 mt-2 flex items-center gap-1 group-hover:translate-x-0.5 transition">
                        {UI[lang].goToEvent} <ArrowRight className="w-3 h-3" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer Navigation */}
          <div
            id="modal-footer"
            className="flex-shrink-0 px-6 py-4 border-t border-neutral-200 bg-neutral-50 flex items-center justify-between gap-4"
          >
            <button
              id="modal-btn-prev"
              onClick={handlePrev}
              disabled={!prevEvent}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition ${
                prevEvent
                  ? 'bg-white hover:bg-neutral-200/80 border border-neutral-300 text-black shadow-sm'
                  : 'bg-neutral-100 text-neutral-400 border border-neutral-200 cursor-not-allowed'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">{UI[lang].previous} {prevEvent ? prevEvent.yearDisplay : ''}</span>
              <span className="sm:hidden">{UI[lang].back}</span>
            </button>

            <span className="text-xs text-neutral-500 font-mono hidden sm:inline">
              {UI[lang].useArrows}
            </span>

            <button
              id="modal-btn-next"
              onClick={handleNext}
              disabled={!nextEvent}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition ${
                nextEvent
                  ? 'bg-black hover:bg-neutral-800 text-white shadow-sm'
                  : 'bg-neutral-200 text-neutral-400 cursor-not-allowed'
              }`}
            >
              <span className="hidden sm:inline">{UI[lang].next} {nextEvent ? nextEvent.yearDisplay : ''}</span>
              <span className="sm:hidden">{UI[lang].forward}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
