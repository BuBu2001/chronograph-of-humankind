import { TimelineEvent, EraInfo } from '../types';
import { PREHISTORY_EVENTS } from './eras/prehistory';
import { ANCIENT_EVENTS } from './eras/ancient';
import { ANTIQUITY_EVENTS } from './eras/antiquity';
import { MIDDLE_AGES_EVENTS } from './eras/middleAges';
import { EARLY_MODERN_EVENTS } from './eras/earlyModern';
import { MODERN_EVENTS } from './eras/modern';
import { CONTEMPORARY_EVENTS } from './eras/contemporary';
import { ERAS_INFO } from './erasInfo';

export * from '../types';
export { ERAS_INFO };

export const TIMELINE_EVENTS: TimelineEvent[] = [
  ...PREHISTORY_EVENTS,
  ...ANCIENT_EVENTS,
  ...ANTIQUITY_EVENTS,
  ...MIDDLE_AGES_EVENTS,
  ...EARLY_MODERN_EVENTS,
  ...MODERN_EVENTS,
  ...CONTEMPORARY_EVENTS,
].sort((a, b) => a.year - b.year);

export function getEventById(id: string): TimelineEvent | undefined {
  return TIMELINE_EVENTS.find((e) => e.id === id);
}

export function getEventsByEra(eraId: string): TimelineEvent[] {
  if (eraId === 'all') return TIMELINE_EVENTS;
  return TIMELINE_EVENTS.filter((e) => e.era === eraId);
}

export function getRelatedEvents(event: TimelineEvent): TimelineEvent[] {
  if (!event.relatedEventIds || event.relatedEventIds.length === 0) {
    const currentIndex = TIMELINE_EVENTS.findIndex((e) => e.id === event.id);
    const related: TimelineEvent[] = [];
    if (currentIndex > 0) related.push(TIMELINE_EVENTS[currentIndex - 1]);
    if (currentIndex < TIMELINE_EVENTS.length - 1) related.push(TIMELINE_EVENTS[currentIndex + 1]);
    return related;
  }
  return event.relatedEventIds
    .map((id) => getEventById(id))
    .filter((e): e is TimelineEvent => Boolean(e));
}
