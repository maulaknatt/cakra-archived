import React, { useEffect, useRef, useState } from 'react';
import { useSmoothCursor } from '../../hooks/useSmoothCursor';
import { lerp } from '../../utils/lerp';

export const CustomCursor: React.FC = () => {
  const cursorState = useSmoothCursor();
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);

  const [hasMouseMoved, setHasMouseMoved] = useState(false);

  useEffect(() => {
    document.body.classList.add('custom-cursor-active');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!hasMouseMoved) {
        ringX = mouseX;
        ringY = mouseY;
        setHasMouseMoved(true);
      }

      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };

    const animateRing = () => {
      ringX = lerp(ringX, mouseX, 0.2);
      ringY = lerp(ringY, mouseY, 0.2);

      if (cursorRingRef.current) {
        cursorRingRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      rafId = requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = requestAnimationFrame(animateRing);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, [hasMouseMoved]);

  if (!hasMouseMoved) return null;

  const isPhotoHover = cursorState.variant === 'hover-photo';
  const isLinkHover = cursorState.variant === 'hover-link';

  return (
    <>
      {/* Central Red Dot Pointer */}
      <div
        ref={cursorDotRef}
        className={`pointer-events-none fixed top-0 left-0 z-[9999999] -ml-1.5 -mt-1.5 h-3 w-3 rounded-full bg-red-600 shadow-[0_0_10px_rgba(220,38,38,0.5)] transition-opacity duration-200 ${
          isPhotoHover ? 'opacity-0 scale-0' : 'opacity-100'
        }`}
        style={{ willChange: 'transform' }}
      />

      {/* Outer Magnetic Ring / Expanded Badge */}
      <div
        ref={cursorRingRef}
        className={`pointer-events-none fixed top-0 left-0 z-[9999999] flex items-center justify-center rounded-full transition-all duration-300 ease-out ${
          isPhotoHover
            ? 'h-20 w-20 -ml-10 -mt-10 bg-neutral-900 text-white font-heading font-bold text-xs tracking-widest uppercase shadow-[0_15px_30px_rgba(0,0,0,0.3)] scale-100 border border-neutral-700'
            : isLinkHover
            ? 'h-12 w-12 -ml-6 -mt-6 bg-black/10 border-2 border-black/80 scale-110 shadow-md'
            : 'h-10 w-10 -ml-5 -mt-5 bg-transparent border-2 border-black/70 shadow-[0_0_15px_rgba(0,0,0,0.1)] scale-100'
        }`}
        style={{ willChange: 'transform' }}
      >
        {isPhotoHover && (
          <span className="tracking-widest select-none font-bold text-white">
            {cursorState.text || 'VIEW'}
          </span>
        )}
      </div>
    </>
  );
};
