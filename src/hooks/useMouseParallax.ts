import { useEffect, useRef, useState } from 'react';
import { lerp } from '../utils/lerp';

interface MousePosition {
  x: number; // Normalized -1 to 1 from screen center
  y: number; // Normalized -1 to 1 from screen center
  rawX: number; // Pixels
  rawY: number; // Pixels
}

export function useMouseParallax(easeFactor = 0.06) {
  const [mouse, setMouse] = useState<MousePosition>({ x: 0, y: 0, rawX: 0, rawY: 0 });
  const targetRef = useRef<{ x: number; y: number; rawX: number; rawY: number }>({
    x: 0,
    y: 0,
    rawX: 0,
    rawY: 0
  });
  const currentRef = useRef<{ x: number; y: number; rawX: number; rawY: number }>({
    x: 0,
    y: 0,
    rawX: 0,
    rawY: 0
  });
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;

      // Calculate normalized coords (-1 to +1)
      const normX = (e.clientX / windowWidth) * 2 - 1;
      const normY = (e.clientY / windowHeight) * 2 - 1;

      targetRef.current = {
        x: normX,
        y: normY,
        rawX: e.clientX,
        rawY: e.clientY
      };
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        const windowWidth = window.innerWidth;
        const windowHeight = window.innerHeight;

        const normX = (touch.clientX / windowWidth) * 2 - 1;
        const normY = (touch.clientY / windowHeight) * 2 - 1;

        targetRef.current = {
          x: normX,
          y: normY,
          rawX: touch.clientX,
          rawY: touch.clientY
        };
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    // Single requestAnimationFrame physics loop for maximum performance
    const animate = () => {
      const target = targetRef.current;
      const current = currentRef.current;

      const nextX = lerp(current.x, target.x, easeFactor);
      const nextY = lerp(current.y, target.y, easeFactor);
      const nextRawX = lerp(current.rawX, target.rawX, easeFactor);
      const nextRawY = lerp(current.rawY, target.rawY, easeFactor);

      currentRef.current = {
        x: nextX,
        y: nextY,
        rawX: nextRawX,
        rawY: nextRawY
      };

      setMouse({
        x: nextX,
        y: nextY,
        rawX: nextRawX,
        rawY: nextRawY
      });

      rafId.current = requestAnimationFrame(animate);
    };

    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [easeFactor]);

  return mouse;
}
