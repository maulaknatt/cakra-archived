import type { Photo } from './photo';

export interface EventTimelineItem {
  time: string;
  activity: string;
  description: string;
}

export interface CakraEvent {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  location: string;
  category: string;
  coverImage: string;
  description: string;
  fullStory: string;
  stats?: {
    participants?: string;
    photosCount?: number;
    duration?: string;
  };
  timeline?: EventTimelineItem[];
  photos?: Photo[];
}
