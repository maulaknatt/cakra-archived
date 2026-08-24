export type PhotoCategory = '17an' | 'ramadan' | 'sumpah-pemuda' | 'kegiatan' | 'kebersamaan';

export type PhotoSize = 'small' | 'medium' | 'large' | 'tall' | 'wide';

export interface Photo {
  id: number;
  src: string;
  title: string;
  event: string;
  eventSlug: string;
  date: string;
  location: string;
  category: PhotoCategory;
  description?: string;
  aspectRatio?: number; // e.g. 1.33 for 4:3, 1.77 for 16:9, 0.8 for portrait
  
  // Layout properties
  rotation?: number; // e.g. -8 to 8 deg
  size?: PhotoSize;
  depth?: number; // 1 to 5
  baseX?: number;
  baseY?: number;
  scale?: number;
  opacity?: number;
}
