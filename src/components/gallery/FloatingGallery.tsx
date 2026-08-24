import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus, Globe } from 'lucide-react';
import { photosData } from '../../data/photos';
import { generateHybridLayout } from '../../utils/random';
import { use3DGlobe } from '../../hooks/use3DGlobe';
import { clamp } from '../../utils/lerp';
import { FloatingPhoto } from './FloatingPhoto';
import { PhotoLightbox } from './PhotoLightbox';

export const FloatingGallery: React.FC = () => {
  const {
    cameraX,
    cameraY,
    autoDriftX,
    galleryWidth,
    rotX,
    rotY,
    zoomScale,
    zoomIn,
    zoomOut,
    toggle3DGlobe
  } = use3DGlobe({ autoPanSpeed: 1.8 });

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [sphereRadius, setSphereRadius] = useState(380);

  // Generate hybrid photos dynamically scaled for Mobile GPU vs Desktop GPU performance
  const hybridPhotos = useMemo(() => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const photoCount = isMobile ? 24 : 36;
    return generateHybridLayout(photosData, photoCount);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const vMin = Math.min(window.innerWidth, window.innerHeight);
      setSphereRadius(Math.max(220, vMin * 0.38));
    };

    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });

    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 150);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer);
    };
  }, []);

  // zoomProgress: 0 = Initial Scattered View, 1 = Unzoomed 3D Globe Earth ("bumi")
  const zoomProgress = clamp((1.0 - zoomScale) / 0.52, 0, 1);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#F8F9FA] bg-grain-light select-none touch-none flex items-center justify-center">
      {/* Optimized Background Soft Glow Flares */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] sm:w-[600px] sm:h-[600px] bg-gradient-to-tr from-red-500/10 via-amber-500/5 to-transparent rounded-full blur-[60px] sm:blur-[120px] pointer-events-none" />

      {/* Central Brand Title & Logo Emblem - Positioned BEHIND the Photos (z-0) */}
      <div className="absolute inset-0 pointer-events-none z-0 flex flex-col items-center justify-center text-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-2 sm:space-y-3 flex flex-col items-center justify-center drop-shadow-sm select-none"
        >
          {/* Main Title */}
          <h1 className="text-5xl sm:text-8xl md:text-9xl font-extrabold font-display tracking-tight text-neutral-900 leading-none">
            CAKRA
          </h1>

          {/* Subtitle */}
          <p className="text-xs sm:text-xl font-light font-sans text-neutral-600 tracking-wide max-w-xs sm:max-w-md mx-auto">
            "Merangkai Momen, Menyatukan Cerita"
          </p>

          {/* Cakra Logo with Circular Border */}
          <div className="pt-2 sm:pt-3 flex items-center justify-center">
            <div className="relative w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full border-2 border-slate-300/80 bg-white shadow-md p-1.5 sm:p-2 flex items-center justify-center backdrop-blur-sm overflow-hidden transition-transform duration-300 hover:scale-105">
              <img
                src="/logo.png"
                alt="Logo CAKRA CS"
                className="w-full h-full object-contain rounded-full"
                onError={(e) => {
                  // Fallback to SVG emblem vector if logo.png doesn't exist
                  e.currentTarget.style.display = 'none';
                  const svg = e.currentTarget.nextElementSibling;
                  if (svg) svg.classList.remove('hidden');
                }}
              />
              <svg viewBox="0 0 48 46" fill="none" className="w-full h-full text-red-600 hidden">
                <path
                  fill="currentColor"
                  d="M25.946 44.938c-.664.845-2.021.375-2.021-.698V33.937a2.26 2.26 0 0 0-2.262-2.262H10.287c-.92 0-1.456-1.04-.92-1.788l7.48-10.471c1.07-1.497 0-3.578-1.842-3.578H1.237c-.92 0-1.456-1.04-.92-1.788L10.013.474c.214-.297.556-.474.92-.474h28.894c.92 0 1.456 1.04.92 1.788l-7.48 10.471c-1.07 1.498 0 3.579 1.842 3.579h11.377c.943 0 1.473 1.088.89 1.83L25.947 44.94z"
                />
              </svg>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 3D Perspective Viewport Container - Positioned IN FRONT of Title (z-10) */}
      <div
        className="relative w-full h-full flex items-center justify-center overflow-hidden z-10 pointer-events-none"
        style={{
          perspective: '1200px',
          perspectiveOrigin: '50% 50%'
        }}
      >
        {/* Gallery Stage (Centered at 50vw, 50vh) */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vmax] h-[150vmax] transition-opacity duration-500 pointer-events-auto origin-center flex items-center justify-center"
          style={{
            transformStyle: 'preserve-3d',
            transform: `translate3d(${cameraX * (1 - zoomProgress)}px, ${cameraY * (1 - zoomProgress)}px, 0) rotateX(${rotX * zoomProgress}deg) rotateY(${rotY * zoomProgress}deg) scale(${zoomScale})`,
            willChange: 'transform',
            opacity: isLoaded ? 1 : 0
          }}
        >
          {hybridPhotos.map((photo, index) => (
            <FloatingPhoto
              key={photo.id}
              photo={photo}
              sphereRadius={sphereRadius}
              zoomProgress={zoomProgress}
              autoDriftX={autoDriftX}
              galleryWidth={galleryWidth}
              onClick={() => setLightboxIndex(index)}
            />
          ))}
        </div>
      </div>

      {/* Sleek Floating Zoom Controls for Mobile & Touch Devices */}
      <div className="fixed bottom-6 right-6 z-30 flex flex-col gap-2.5 pointer-events-auto">
        <button
          onClick={zoomIn}
          aria-label="Zoom In"
          className="w-11 h-11 rounded-full bg-white/90 backdrop-blur-md border border-neutral-200 shadow-md text-neutral-800 flex items-center justify-center hover:bg-white active:scale-90 transition-all duration-200"
        >
          <Plus className="w-5 h-5" />
        </button>
        <button
          onClick={zoomOut}
          aria-label="Zoom Out"
          className="w-11 h-11 rounded-full bg-white/90 backdrop-blur-md border border-neutral-200 shadow-md text-neutral-800 flex items-center justify-center hover:bg-white active:scale-90 transition-all duration-200"
        >
          <Minus className="w-5 h-5" />
        </button>
        <button
          onClick={toggle3DGlobe}
          aria-label="Toggle 3D Globe View"
          className="w-11 h-11 rounded-full bg-white/90 backdrop-blur-md border border-neutral-200 shadow-md text-neutral-800 flex items-center justify-center hover:bg-white active:scale-90 transition-all duration-200"
        >
          <Globe className="w-5 h-5" />
        </button>
      </div>

      {/* Lightbox Modal Viewer */}
      <PhotoLightbox
        photos={hybridPhotos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
};
