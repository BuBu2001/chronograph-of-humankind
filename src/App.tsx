/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { TIMELINE_EVENTS, ERAS_INFO, TimelineEvent, EraType, CategoryType } from './data/timelineEvents';
import { FullscreenStoryModal } from './components/FullscreenStoryModal';
import {
  Lang,
  UI,
  ERA_LABELS,
  CATEGORY_LABELS,
  getLocalizedEvents,
  getLocalizedEraInfo,
  getLocalizedRelatedEvents,
} from './i18n';
import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  MapPin,
  Lightbulb,
  Search,
  Maximize2,
  BookOpen,
  Calendar,
  Layers,
  Sparkles,
  HelpCircle,
  Clock,
  Compass,
  ArrowRight,
  CheckCircle2,
  Award,
  Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type ViewMode = 'timeline' | 'encyclopedia' | 'eras' | 'quiz';

export default function App() {
  const [selectedEventId, setSelectedEventId] = useState<string>(TIMELINE_EVENTS[0]?.id || '');
  const [storyModalEvent, setStoryModalEvent] = useState<TimelineEvent | null>(null);
  const [hoveredEventId, setHoveredEventId] = useState<string | null>(null);
  const [selectedEra, setSelectedEra] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [zoomLevel, setZoomLevel] = useState<number>(1); // 0.6 to 1.8
  const [viewMode, setViewMode] = useState<ViewMode>('timeline');
  const [lang, setLang] = useState<Lang>('ru');
  
  // Interactive Quiz State
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizQuestionIndex, setQuizQuestionIndex] = useState<number>(0);
  const [quizUserAnswers, setQuizUserAnswers] = useState<Record<number, number>>({});
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  // Dragging state for timeline axis
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStartX, setDragStartX] = useState<number>(0);
  const [scrollStartLeft, setScrollStartLeft] = useState<number>(0);
  const [hasMoved, setHasMoved] = useState<boolean>(false);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const localizedEvents = useMemo(() => getLocalizedEvents(lang), [lang]);

  const eras = useMemo(
    () =>
      Object.entries(ERA_LABELS[lang]).map(([id, label]) => ({
        id,
        label,
      })),
    [lang]
  );

  const categories = useMemo(
    () =>
      Object.entries(CATEGORY_LABELS[lang]).map(([id, label]) => ({
        id: lang === 'en' && id !== 'all' ? label : id,
        label,
      })),
    [lang]
  );

  const filteredEvents = useMemo(() => {
    return localizedEvents.filter((e) => {
      const matchesEra = selectedEra === 'all' || e.era === selectedEra;
      const matchesCat = selectedCategory === 'all' || e.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === '' ||
        e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.yearDisplay.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.location.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesEra && matchesCat && matchesSearch;
    });
  }, [localizedEvents, selectedEra, selectedCategory, searchQuery]);

  const selectedEvent =
    localizedEvents.find((e) => e.id === selectedEventId) ||
    filteredEvents[0] ||
    localizedEvents[0];

  const hoveredEvent = localizedEvents.find((e) => e.id === hoveredEventId);

  // Events that have quiz questions
  const quizEvents = useMemo(() => {
    return localizedEvents.filter((e) => Boolean(e.triviaQuiz));
  }, [localizedEvents]);

  // Timeline Mouse Dragging handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setHasMoved(false);
    setDragStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollStartLeft(scrollContainerRef.current.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - dragStartX) * 1.5;
    if (Math.abs(walk) > 4) {
      setHasMoved(true);
    }
    scrollContainerRef.current.scrollLeft = scrollStartLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (!scrollContainerRef.current) return;
    if (e.deltaY !== 0 && !e.shiftKey) {
      scrollContainerRef.current.scrollLeft += e.deltaY;
    }
  };

  const scrollToEvent = (id: string) => {
    setSelectedEventId(id);
    const element = document.getElementById(`node-${id}`);
    if (element && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const elementLeft = element.offsetLeft;
      const elementWidth = element.offsetWidth;
      const containerWidth = container.offsetWidth;
      const targetScroll = elementLeft - containerWidth / 2 + elementWidth / 2;
      container.scrollTo({
        left: targetScroll,
        behavior: 'smooth',
      });
    }
  };

  const handlePrev = () => {
    const currentIndex = filteredEvents.findIndex((e) => e.id === selectedEventId);
    if (currentIndex > 0) {
      scrollToEvent(filteredEvents[currentIndex - 1].id);
    }
  };

  const handleNext = () => {
    const currentIndex = filteredEvents.findIndex((e) => e.id === selectedEventId);
    if (currentIndex < filteredEvents.length - 1) {
      scrollToEvent(filteredEvents[currentIndex + 1].id);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === 'INPUT') return;
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === '+' || e.key === '=') setZoomLevel((z) => Math.min(1.8, z + 0.15));
      if (e.key === '-') setZoomLevel((z) => Math.max(0.6, z - 0.15));
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedEventId, filteredEvents]);

  // Center initial view
  useEffect(() => {
    if (filteredEvents.length > 0 && viewMode === 'timeline') {
      scrollToEvent(filteredEvents[0].id);
    }
  }, [selectedEra, selectedCategory, viewMode]);

  const nodeGapPx = Math.round(140 * zoomLevel);

  return (
    <div
      id="main-app"
      className="min-h-screen w-full bg-white text-black flex flex-col justify-between select-none overflow-hidden font-sans selection:bg-black selection:text-white"
    >
      {/* Top Header & Toolbar */}
      <header
        id="app-header"
        className="w-full border-b border-neutral-200 bg-white/95 backdrop-blur-md sticky top-0 z-30 px-4 sm:px-6 py-3.5 flex flex-col gap-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Brand & View Switcher */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-black"></span>
              <h1 className="text-base sm:text-lg font-bold tracking-tight text-neutral-900">
                {UI[lang].brand}
              </h1>
            </div>

            {/* Language Toggle RU/US */}
            <div
              className="flex items-center bg-neutral-100 p-1 rounded-xl text-xs font-medium border border-neutral-200"
              role="group"
              aria-label="Language"
            >
              <button
                id="lang-ru"
                onClick={() => setLang('ru')}
                className={`px-2.5 py-1.5 rounded-lg transition flex items-center gap-1.5 ${
                  lang === 'ru' ? 'bg-white text-black shadow-sm font-semibold' : 'text-neutral-600 hover:text-black'
                }`}
              >
                <span className="w-4 h-3 rounded-[3px] overflow-hidden inline-flex items-center justify-center bg-gradient-to-br from-white to-neutral-200 text-[8px] font-bold text-neutral-900 ring-1 ring-neutral-300">
                  RU
                </span>
                <span className="hidden md:inline">RU</span>
              </button>
              <button
                id="lang-en"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1.5 rounded-lg transition flex items-center gap-1.5 ${
                  lang === 'en' ? 'bg-white text-black shadow-sm font-semibold' : 'text-neutral-600 hover:text-black'
                }`}
              >
                <span className="w-4 h-3 rounded-[3px] overflow-hidden inline-flex items-center justify-center bg-gradient-to-br from-blue-600 to-blue-400 text-[8px] font-bold text-white ring-1 ring-blue-300">
                  US
                </span>
                <span className="hidden md:inline">US</span>
              </button>
            </div>

            {/* View Mode Tabs */}
            <div className="hidden sm:flex items-center bg-neutral-100 p-1 rounded-xl text-xs font-medium border border-neutral-200">
              <button
                id="view-timeline"
                onClick={() => setViewMode('timeline')}
                className={`px-3 py-1.5 rounded-lg transition flex items-center gap-1.5 ${
                  viewMode === 'timeline' ? 'bg-white text-black shadow-sm font-semibold' : 'text-neutral-600 hover:text-black'
                }`}
              >
                <Clock className="w-3.5 h-3.5" /> {UI[lang].tabTimeline}
              </button>
              <button
                id="view-encyclopedia"
                onClick={() => setViewMode('encyclopedia')}
                className={`px-3 py-1.5 rounded-lg transition flex items-center gap-1.5 ${
                  viewMode === 'encyclopedia' ? 'bg-white text-black shadow-sm font-semibold' : 'text-neutral-600 hover:text-black'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" /> {UI[lang].tabEncyclopedia}
              </button>
              <button
                id="view-eras"
                onClick={() => setViewMode('eras')}
                className={`px-3 py-1.5 rounded-lg transition flex items-center gap-1.5 ${
                  viewMode === 'eras' ? 'bg-white text-black shadow-sm font-semibold' : 'text-neutral-600 hover:text-black'
                }`}
              >
                <Layers className="w-3.5 h-3.5" /> {UI[lang].tabEras}
              </button>
              <button
                id="view-quiz"
                onClick={() => setViewMode('quiz')}
                className={`px-3 py-1.5 rounded-lg transition flex items-center gap-1.5 ${
                  viewMode === 'quiz' ? 'bg-amber-500 text-white shadow-sm font-semibold' : 'text-neutral-600 hover:text-black'
                }`}
              >
                <HelpCircle className="w-3.5 h-3.5" /> {UI[lang].tabQuiz}
              </button>
            </div>
          </div>

          {/* Search bar & Zoom Controls */}
          <div className="flex items-center gap-2 flex-1 max-w-xs sm:max-w-sm justify-end">
            <div className="relative w-full">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                id="input-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={UI[lang].searchPlaceholder}
                className="w-full pl-8 pr-3 py-1.5 bg-neutral-50 hover:bg-neutral-100/80 focus:bg-white text-xs rounded-full border border-neutral-200 focus:outline-none focus:ring-1 focus:ring-black transition"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-neutral-400 hover:text-black"
                >
                  ✕
                </button>
              )}
            </div>

            {viewMode === 'timeline' && (
              <div className="hidden lg:flex items-center bg-neutral-100 rounded-full border border-neutral-200 p-0.5">
                <button
                  id="btn-zoom-out"
                  onClick={() => setZoomLevel((z) => Math.max(0.6, z - 0.15))}
                  title={UI[lang].zoomOut}
                  className="p-1.5 hover:bg-white rounded-full text-neutral-600 hover:text-black transition"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <span className="text-[11px] font-mono px-2 text-neutral-600">
                  {Math.round(zoomLevel * 100)}%
                </span>
                <button
                  id="btn-zoom-in"
                  onClick={() => setZoomLevel((z) => Math.min(1.8, z + 0.15))}
                  title={UI[lang].zoomIn}
                  className="p-1.5 hover:bg-white rounded-full text-neutral-600 hover:text-black transition"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile View Switcher */}
        <div className="flex sm:hidden items-center justify-between bg-neutral-100 p-1 rounded-xl text-xs font-medium border border-neutral-200">
          <button
            onClick={() => setViewMode('timeline')}
            className={`flex-1 py-1.5 rounded-lg transition text-center ${
              viewMode === 'timeline' ? 'bg-white text-black font-bold shadow-sm' : 'text-neutral-600'
            }`}
          >
            {UI[lang].tabTimelineShort}
          </button>
          <button
            onClick={() => setViewMode('encyclopedia')}
            className={`flex-1 py-1.5 rounded-lg transition text-center ${
              viewMode === 'encyclopedia' ? 'bg-white text-black font-bold shadow-sm' : 'text-neutral-600'
            }`}
          >
            {UI[lang].tabEncyclopediaShort}
          </button>
          <button
            onClick={() => setViewMode('eras')}
            className={`flex-1 py-1.5 rounded-lg transition text-center ${
              viewMode === 'eras' ? 'bg-white text-black font-bold shadow-sm' : 'text-neutral-600'
            }`}
          >
            {UI[lang].tabErasShort}
          </button>
          <button
            onClick={() => setViewMode('quiz')}
            className={`flex-1 py-1.5 rounded-lg transition text-center ${
              viewMode === 'quiz' ? 'bg-amber-500 text-white font-bold shadow-sm' : 'text-neutral-600'
            }`}
          >
            {UI[lang].tabQuizShort}
          </button>
        </div>

        {/* Filters Row: Eras and Categories */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs no-scrollbar">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 flex items-center gap-1 flex-shrink-0">
            <Filter className="w-3 h-3" /> {UI[lang].eraLabel}
          </span>
          {eras.map((era) => (
            <button
              key={era.id}
              onClick={() => setSelectedEra(era.id)}
              className={`px-3 py-1 rounded-full whitespace-nowrap transition text-xs ${
                selectedEra === era.id
                  ? 'bg-black text-white font-semibold shadow-xs'
                  : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-700'
              }`}
            >
              {era.label}
            </button>
          ))}

          <div className="h-4 w-px bg-neutral-200 mx-1 flex-shrink-0" />

          <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 flex items-center gap-1 flex-shrink-0">
            {UI[lang].categoryLabel}
          </span>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-2.5 py-1 rounded-full whitespace-nowrap transition text-xs ${
                selectedCategory === cat.id
                  ? 'bg-neutral-800 text-white font-semibold'
                  : 'bg-neutral-50 hover:bg-neutral-100 text-neutral-600 border border-neutral-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </header>

      {/* ========================================================= */}
      {/* VIEW 1: HORIZONTAL INTERACTIVE TIMELINE AXIS */}
      {/* ========================================================= */}
      {viewMode === 'timeline' && (
        <main
          id="timeline-view"
          className="flex-1 flex flex-col justify-between overflow-hidden relative"
        >
          {/* Scrollable Timeline Canvas */}
          <div
            ref={scrollContainerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
            onWheel={handleWheel}
            className={`flex-1 flex items-center overflow-x-auto overflow-y-hidden px-16 sm:px-24 select-none relative ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
            style={{
              scrollbarWidth: 'thin',
              scrollbarColor: '#d4d4d4 transparent',
            }}
          >
            {filteredEvents.length === 0 ? (
              <div className="w-full text-center py-20 text-neutral-400">
                {UI[lang].noResults}
              </div>
            ) : (
              <div
                className="flex items-center relative py-24 min-w-max"
                style={{ gap: `${nodeGapPx}px` }}
              >
                {/* Continuous Centerline */}
                <div
                  id="timeline-continuous-axis"
                  className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] bg-neutral-300 pointer-events-none z-0"
                />

                {filteredEvents.map((item, index) => {
                  const isSelected = item.id === selectedEvent?.id;
                  const isHovered = item.id === hoveredEventId;
                  const isEven = index % 2 === 0;

                  return (
                    <div
                      key={item.id}
                      id={`node-${item.id}`}
                      onMouseEnter={() => setHoveredEventId(item.id)}
                      onMouseLeave={() => setHoveredEventId(null)}
                      onClick={() => {
                        if (!hasMoved) {
                          scrollToEvent(item.id);
                        }
                      }}
                      onDoubleClick={() => {
                        setStoryModalEvent(item);
                      }}
                      className="flex flex-col items-center relative z-10 cursor-pointer group"
                    >
                      {/* Top Label (for even nodes) */}
                      {isEven && (
                        <div
                          className={`absolute bottom-8 flex flex-col items-center text-center w-48 transition-all duration-300 ${
                            isSelected
                              ? 'scale-105 opacity-100'
                              : isHovered
                              ? 'opacity-100 translate-y-[-2px]'
                              : 'opacity-70 group-hover:opacity-100'
                          }`}
                        >
                          <span
                            className={`font-mono text-xs font-bold tracking-tight mb-1 transition ${
                              isSelected ? 'text-black font-extrabold' : 'text-neutral-500'
                            }`}
                          >
                            {item.yearDisplay}
                          </span>
                          <span
                            className={`text-xs font-semibold leading-tight line-clamp-2 ${
                              isSelected ? 'text-black' : 'text-neutral-700'
                            }`}
                          >
                            {item.title}
                          </span>
                        </div>
                      )}

                      {/* Timeline Central Node Dot */}
                      <motion.div
                        whileHover={{ scale: 1.4 }}
                        animate={{
                          scale: isSelected ? 1.3 : 1,
                        }}
                        className={`w-4 h-4 rounded-full border-2 transition-all flex items-center justify-center ${
                          isSelected
                            ? 'bg-black border-black ring-4 ring-neutral-200'
                            : 'bg-white border-neutral-400 group-hover:border-black group-hover:bg-neutral-100'
                        }`}
                      >
                        {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </motion.div>

                      {/* Bottom Label (for odd nodes) */}
                      {!isEven && (
                        <div
                          className={`absolute top-8 flex flex-col items-center text-center w-48 transition-all duration-300 ${
                            isSelected
                              ? 'scale-105 opacity-100'
                              : isHovered
                              ? 'opacity-100 translate-y-[2px]'
                              : 'opacity-70 group-hover:opacity-100'
                          }`}
                        >
                          <span
                            className={`font-mono text-xs font-bold tracking-tight mb-1 transition ${
                              isSelected ? 'text-black font-extrabold' : 'text-neutral-500'
                            }`}
                          >
                            {item.yearDisplay}
                          </span>
                          <span
                            className={`text-xs font-semibold leading-tight line-clamp-2 ${
                              isSelected ? 'text-black' : 'text-neutral-700'
                            }`}
                          >
                            {item.title}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Bottom Event Inspector Card */}
          {selectedEvent && (
            <div
              id="event-inspector-panel"
              className="w-full bg-neutral-50 border-t border-neutral-200 p-4 sm:p-6 z-20 transition-all"
            >
              <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="text-xs font-mono font-extrabold px-2.5 py-0.5 bg-black text-white rounded-full">
                      {selectedEvent.yearDisplay}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-0.5 bg-neutral-200 text-neutral-800 rounded-full">
                      {selectedEvent.eraName}
                    </span>
                    <span className="text-xs text-neutral-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {selectedEvent.location}
                    </span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold tracking-tight text-neutral-900 line-clamp-1">
                    {selectedEvent.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 line-clamp-2 leading-relaxed">
                    {selectedEvent.description}
                  </p>
                </div>

                <div className="flex items-center gap-3 flex-shrink-0 w-full md:w-auto justify-between md:justify-end">
                  <div className="flex items-center gap-1">
                    <button
                      id="btn-prev-event"
                      onClick={handlePrev}
                      title={UI[lang].prevEventTitle}
                      className="p-2 rounded-xl bg-white hover:bg-neutral-200 border border-neutral-300 text-black transition"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      id="btn-next-event"
                      onClick={handleNext}
                      title={UI[lang].nextEventTitle}
                      className="p-2 rounded-xl bg-white hover:bg-neutral-200 border border-neutral-300 text-black transition"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    id="btn-open-fullscreen-story"
                    onClick={() => setStoryModalEvent(selectedEvent)}
                    className="px-4 py-2 bg-black hover:bg-neutral-800 text-white rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition shadow-sm"
                  >
                    <Maximize2 className="w-4 h-4" />
                    <span>{UI[lang].openDossier}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      )}

      {/* ========================================================= */}
      {/* VIEW 2: ENCYCLOPEDIA & CHRONICLE FEED */}
      {/* ========================================================= */}
      {viewMode === 'encyclopedia' && (
        <main
          id="encyclopedia-view"
          className="flex-1 overflow-y-auto px-4 sm:px-8 py-8 max-w-5xl mx-auto w-full space-y-6"
        >
          <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900">
                {UI[lang].chronicleTitle}
              </h2>
              <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                {UI[lang].chronicleFound(filteredEvents.length)}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {filteredEvents.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => setStoryModalEvent(item)}
                className="p-5 rounded-2xl bg-neutral-50 hover:bg-neutral-100/90 border border-neutral-200 hover:border-neutral-400 transition cursor-pointer group space-y-3"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold px-3 py-1 bg-black text-white rounded-full">
                      {item.yearDisplay}
                    </span>
                    <span className="text-xs font-semibold text-neutral-600 bg-neutral-200 px-2.5 py-0.5 rounded-full">
                      {item.eraName}
                    </span>
                    <span className="text-xs text-neutral-500">{item.category}</span>
                  </div>
                  <span className="text-xs text-neutral-400 flex items-center gap-1 group-hover:text-black transition">
                    {UI[lang].more} <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                  </span>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-bold text-neutral-900 group-hover:text-black transition">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-700 mt-1 leading-relaxed line-clamp-3 font-serif">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center gap-4 text-xs text-neutral-500 pt-2 border-t border-neutral-200/80 flex-wrap">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-neutral-400" /> {item.location}
                  </span>
                  <span className="flex items-center gap-1 font-medium text-neutral-700">
                    <Sparkles className="w-3 h-3 text-amber-500" /> {item.fact}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </main>
      )}

      {/* ========================================================= */}
      {/* VIEW 3: ERAS & CIVILIZATIONS EXPLORER */}
      {/* ========================================================= */}
      {viewMode === 'eras' && (
        <main
          id="eras-view"
          className="flex-1 overflow-y-auto px-4 sm:px-8 py-8 max-w-5xl mx-auto w-full space-y-8"
        >
          <div className="border-b border-neutral-200 pb-4">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900">
              {UI[lang].erasTitle}
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-1">
              {UI[lang].erasSubtitle}
            </p>
          </div>

          <div className="space-y-8">
            {Object.entries(getLocalizedEraInfo(lang)).map(([key, era]) => {
              const eraEvents = TIMELINE_EVENTS.filter((e) => e.era === key);

              return (
                <div
                  key={key}
                  className="rounded-2xl border border-neutral-200 bg-neutral-50 overflow-hidden shadow-xs space-y-5 p-6"
                >
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div>
                      <span className="font-mono text-xs font-bold text-neutral-500 uppercase tracking-widest block mb-1">
                        {era.period}
                      </span>
                      <h3 className="text-xl font-extrabold text-neutral-900">{era.name}</h3>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedEra(key);
                        setViewMode('timeline');
                      }}
                      className="px-3.5 py-1.5 bg-black hover:bg-neutral-800 text-white text-xs font-semibold rounded-xl transition flex items-center gap-1.5"
                    >
                      {UI[lang].eventsOnTimeline(eraEvents.length)} <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-sm text-neutral-800 leading-relaxed font-serif">
                    {era.summary}
                  </p>

                  {/* Grid of Key themes & breakthroughs */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    <div className="bg-white p-4 rounded-xl border border-neutral-200 space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 flex items-center gap-1.5">
                        <Compass className="w-3.5 h-3.5 text-black" /> {UI[lang].keyProcesses}
                      </h4>
                      <ul className="space-y-1.5 text-xs text-neutral-700">
                        {era.keyThemes.map((theme, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-black font-bold">•</span>
                            <span>{theme}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-white p-4 rounded-xl border border-neutral-200 space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" /> {UI[lang].breakthroughsLabel}
                      </h4>
                      <ul className="space-y-1.5 text-xs text-neutral-700">
                        {era.breakthroughs.map((bt, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-amber-600 font-bold">•</span>
                            <span>{bt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Civilizations tag list */}
                  <div className="flex items-center gap-2 flex-wrap pt-2">
                    <span className="text-xs font-semibold text-neutral-500">{UI[lang].centers}</span>
                    {era.civilizations.map((civ, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 bg-white border border-neutral-200 rounded-lg text-xs font-medium text-neutral-800"
                      >
                        {civ}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      )}

      {/* ========================================================= */}
      {/* VIEW 4: INTERACTIVE HISTORY QUIZ MODE */}
      {/* ========================================================= */}
      {viewMode === 'quiz' && (
        <main
          id="quiz-view"
          className="flex-1 overflow-y-auto px-4 sm:px-8 py-8 max-w-2xl mx-auto w-full flex flex-col justify-center"
        >
          {quizEvents.length > 0 && !quizFinished && (
            <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="flex items-center justify-between text-xs text-neutral-500 border-b border-neutral-200 pb-3">
                <span className="font-semibold text-neutral-800">
                  {UI[lang].quizProgress(quizQuestionIndex + 1, quizEvents.length)}
                </span>
                <span className="font-mono bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-full font-bold">
                  {UI[lang].quizScoreLabel} {quizScore}
                </span>
              </div>

              {quizEvents[quizQuestionIndex]?.triviaQuiz && (
                <div className="space-y-6">
                  <div>
                    <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest block mb-1">
                      {quizEvents[quizQuestionIndex].eraName} • {quizEvents[quizQuestionIndex].yearDisplay}
                    </span>
                    <h3 className="text-lg sm:text-xl font-extrabold text-neutral-900">
                      {quizEvents[quizQuestionIndex].triviaQuiz!.question}
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {quizEvents[quizQuestionIndex].triviaQuiz!.options.map((option, optIdx) => {
                      const isAnswered = quizUserAnswers[quizQuestionIndex] !== undefined;
                      const isSelected = quizUserAnswers[quizQuestionIndex] === optIdx;
                      const isCorrect = optIdx === quizEvents[quizQuestionIndex].triviaQuiz!.correctIndex;

                      let style = 'bg-white border-neutral-200 hover:bg-neutral-100 text-neutral-800';
                      if (isAnswered) {
                        if (isCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                        else if (isSelected && !isCorrect) style = 'bg-rose-50 border-rose-500 text-rose-950';
                        else style = 'bg-white border-neutral-200 opacity-60 text-neutral-400';
                      }

                      return (
                        <button
                          key={optIdx}
                          disabled={isAnswered}
                          onClick={() => {
                            setQuizUserAnswers((prev) => ({ ...prev, [quizQuestionIndex]: optIdx }));
                            if (optIdx === quizEvents[quizQuestionIndex].triviaQuiz!.correctIndex) {
                              setQuizScore((s) => s + 1);
                            }
                          }}
                          className={`w-full text-left p-4 rounded-xl border text-xs sm:text-sm transition flex items-center justify-between ${style}`}
                        >
                          <span>{option}</span>
                          {isAnswered && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation and Next Button */}
                  {quizUserAnswers[quizQuestionIndex] !== undefined && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4 pt-2 border-t border-neutral-200"
                    >
                      <div className="p-4 bg-white rounded-xl border border-neutral-200 text-xs sm:text-sm text-neutral-700 leading-relaxed">
                        <span className="font-bold text-neutral-900 block mb-1">{UI[lang].quizExplanation}</span>
                        {quizEvents[quizQuestionIndex].triviaQuiz!.explanation}
                      </div>

                      <div className="flex justify-end">
                        {quizQuestionIndex < quizEvents.length - 1 ? (
                          <button
                            onClick={() => setQuizQuestionIndex((i) => i + 1)}
                            className="px-5 py-2.5 bg-black hover:bg-neutral-800 text-white rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition shadow-sm"
                          >
                            {UI[lang].quizNext} <ArrowRight className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            onClick={() => setQuizFinished(true)}
                            className="px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition shadow-sm"
                          >
                            {UI[lang].quizFinish} <Award className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </div>
              )}
            </div>
          )}

          {quizFinished && (
            <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-8 text-center space-y-5">
              <div className="w-16 h-16 bg-amber-100 text-amber-800 rounded-full flex items-center justify-center mx-auto">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-extrabold text-neutral-900">{UI[lang].quizDone}</h3>
              <p className="text-sm text-neutral-600">
                {UI[lang].quizResult(quizScore, quizEvents.length)}
              </p>
              <button
                onClick={() => {
                  setQuizScore(0);
                  setQuizQuestionIndex(0);
                  setQuizUserAnswers({});
                  setQuizFinished(false);
                }}
                className="px-6 py-2.5 bg-black text-white rounded-xl text-xs sm:text-sm font-semibold hover:bg-neutral-800 transition"
              >
                {UI[lang].quizRestart}
              </button>
            </div>
          )}
        </main>
      )}

      {/* Fullscreen Story Reader Modal */}
      <FullscreenStoryModal
        event={storyModalEvent}
        allEvents={filteredEvents}
        lang={lang}
        onClose={() => setStoryModalEvent(null)}
        onSelectEvent={(id) => {
          const ev = localizedEvents.find((e) => e.id === id);
          if (ev) setStoryModalEvent(ev);
        }}
      />
    </div>
  );
}
