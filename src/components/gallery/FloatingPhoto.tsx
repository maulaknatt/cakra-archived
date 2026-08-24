import React, { useState } from 'react';
import type { Photo } from '../../types/photo';
import type { HybridPhotoItem } from '../../utils/random';
import { lerp } from '../../utils/lerp';
import { setCursorState, resetCursorState } from '../../hooks/useSmoothCursor';

interface FloatingPhotoProps {
  photo: Photo & HybridPhotoItem;
  sphereRadius: number;
  zoomProgress: number; // 0 = Scattered Landscape (Initial), 1 = 3D Globe Earth (Unzoom)
  autoDriftX: number;
  galleryWidth: number;
  onClick: () => void;
}

export const FloatingPhoto: React.FC<FloatingPhotoProps> = React.memo(({
  photo,
  sphereRadius,
  zoomProgress,
  autoDriftX,
  galleryWidth,
  onClick
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    setCursorState({
      text: 'VIEW',
      variant: 'hover-photo',
      isHovered: true
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    resetCursorState();
  };

  // Seamless Infinite Looping Math for 2D Scattered Mode
  const canvasW = galleryWidth || 2000;
  const driftPercent = (autoDriftX / canvasW) * 100;

  // Wrap X percentage between 4% and 96% so left side never empties out
  const rawLandX = photo.landX + driftPercent;
  const wrappedLandX = ((((rawLandX - 4) % 92) + 92) % 92) + 4;

  // Interpolate 2D percentage origin -> 50% center for 3D Globe Earth
  const posX = lerp(wrappedLandX, 50, zoomProgress);
  const posY = lerp(photo.landY, 50, zoomProgress);

  // Interpolate 3D offsets & rotations
  const transX = lerp(0, photo.unitX * sphereRadius, zoomProgress);
  const transY = lerp(0, photo.unitY * sphereRadius, zoomProgress);
  const transZ = lerp(0, photo.unitZ * sphereRadius, zoomProgress);

  const rotX = lerp(0, photo.globeRotX, zoomProgress);
  const rotY = lerp(0, photo.globeRotY, zoomProgress);
  const rotZ = lerp(photo.landRotation, 0, zoomProgress);

  // Mobile-responsive size classes
  const getSizeClasses = (size?: string) => {
    switch (size) {
      case 'small':
        return 'w-16 h-22 sm:w-24 sm:h-32 md:w-32 md:h-44';
      case 'large':
        return 'w-24 h-32 sm:w-36 sm:h-48 md:w-48 md:h-64';
      case 'tall':
        return 'w-18 h-28 sm:w-28 sm:h-44 md:w-36 md:h-56';
      case 'wide':
        return 'w-28 h-20 sm:w-44 sm:h-32 md:w-56 md:h-40';
      default:
        return 'w-20 h-28 sm:w-32 sm:h-40 md:w-40 md:h-52';
    }
  };

  return (
    <div
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform duration-300 ease-out group ${getSizeClasses(
        photo.size
      )}`}
      style={{
        left: `${posX}%`,
        top: `${posY}%`,
        zIndex: isHovered ? 99 : photo.zIndex,
        transform: `translate3d(${transX}px, ${transY}px, ${transZ}px) rotateY(${rotY}deg) rotateX(${rotX}deg) rotateZ(${rotZ}deg) scale(${
          isHovered ? 1.12 : 1
        })`,
        transformStyle: 'preserve-3d',
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        willChange: 'transform, left, top'
      }}
    >
      <div className="relative w-full h-full rounded-lg sm:rounded-xl overflow-hidden bg-white border border-black/10 shadow-sm md:shadow-md group-hover:border-black/30 group-hover:shadow-xl transition-all duration-300">
        {/* Photo Image */}
        <img
          src={photo.src}
          alt={photo.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover select-none transition-transform duration-500 group-hover:scale-105"
        />

        {/* Minimal Label Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-2 sm:p-3 flex flex-col justify-end pointer-events-none">
          <span className="text-[8px] sm:text-[9px] uppercase font-mono font-bold tracking-widest text-red-400">
            {photo.event}
          </span>
          <h4 className="text-[10px] sm:text-xs font-bold font-heading text-white truncate">
            {photo.title}
          </h4>
        </div>
      </div>
    </div>
  );
});
