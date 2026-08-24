import React from 'react';
import type { Photo } from '../../types/photo';

interface PhotoMetadataProps {
  photo: Photo;
  isVisible: boolean;
}

export const PhotoMetadata: React.FC<PhotoMetadataProps> = ({ photo, isVisible }) => {
  return (
    <div
      className={`absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent rounded-b-xl transition-all duration-300 pointer-events-none ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-3'
      }`}
    >
      <div className="flex flex-col gap-0.5 text-left">
        <span className="text-[10px] uppercase font-semibold tracking-wider text-red-400">
          {photo.event}
        </span>
        <h4 className="text-xs font-bold text-white font-heading truncate line-clamp-1">
          {photo.title}
        </h4>
        <span className="text-[9px] text-neutral-400 font-sans">
          {photo.location}
        </span>
      </div>
    </div>
  );
};
