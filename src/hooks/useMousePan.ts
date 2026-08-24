import { useEffect, useRef, useState, useCallback } from 'react';
import { lerp, clamp } from '../utils/lerp';

interface MousePanOptions {
  easeFactor?: number; // 0.045 for smooth viscous momentum
  autoPanSpeed?: number; // slow rightward drift speed (e.g. 0.2 px/frame)
}

export function useMousePan(options: MousePanOptions = {}) {
  const { easeFactor = 0.045, autoPanSpeed = 0.25 } = options;

  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [zoomScale, setZoomScale] = useState(1.0);
  const [gallerySize, setGallerySize] = useState({ width: 0, height: 0 });

  const targetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const currentRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const autoDriftXRef = useRef(0);
  const initializedRef = useRef(false);
  const targetZoomRef = useRef(1.0);
  const currentZoomRef = useRef(1.0);

  const touchStartRef = useRef<{ x: number; y: number; currentX: number; currentY: number } | null>(null);

  // Zoom control helpers
  const setZoom = useCallback((newZoom: number) => {
    const clamped = clamp(newZoom, 0.35, 1.8);
    targetZoomRef.current = clamped;
  }, []);

  const zoomIn = useCallback(() => {
    setZoom(targetZoomRef.current + 0.2);
  }, [setZoom]);

  const zoomOut = useCallback(() => {
    setZoom(targetZoomRef.current - 0.2);
  }, [setZoom]);

  const resetZoom = useCallback(() => {
    setZoom(1.0);
  }, [setZoom]);

  useEffect(() => {
    let rafId: number;

    const updateBounds = () => {
      const vmax = Math.max(window.innerWidth, window.innerHeight);
      const gWidth = vmax * 1.5;
      const gHeight = vmax * 1.5;

      setGallerySize({ width: gWidth, height: gHeight });

      const maxX = gWidth - window.innerWidth;
      const maxY = gHeight - window.innerHeight;

      if (!initializedRef.current && maxX > 0 && maxY > 0) {
        const initX = -maxX * 0.5;
        const initY = -maxY * 0.45;
        targetRef.current = { x: initX, y: initY };
        currentRef.current = { x: initX, y: initY };
        setCoords({ x: initX, y: initY });
        initializedRef.current = true;
      }
    };

    updateBounds();
    window.addEventListener('resize', updateBounds, { passive: true });

    // Mouse Movement Tracking
    const handleMouseMove = (e: MouseEvent) => {
      const gWidth = Math.max(window.innerWidth, window.innerHeight) * 1.5;
      const gHeight = Math.max(window.innerWidth, window.innerHeight) * 1.5;

      const maxX = gWidth - window.innerWidth;
      const maxY = gHeight - window.innerHeight;

      const xDecimal = e.clientX / window.innerWidth;
      const yDecimal = e.clientY / window.innerHeight;

      // Base target calculation combining mouse position + slow auto drift
      targetRef.current = {
        x: -maxX * xDecimal + autoDriftXRef.current,
        y: -maxY * yDecimal
      };
    };

    // Mouse Wheel Zooming (Scroll wheel zoom in / out)
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = -e.deltaY * 0.0015;
      const nextZoom = clamp(targetZoomRef.current + delta, 0.35, 1.8);
      targetZoomRef.current = nextZoom;
    };

    // Touch Dragging
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        touchStartRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
          currentX: currentRef.current.x,
          currentY: currentRef.current.y
        };
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1 && touchStartRef.current) {
        const deltaX = e.touches[0].clientX - touchStartRef.current.x;
        const deltaY = e.touches[0].clientY - touchStartRef.current.y;

        const gWidth = Math.max(window.innerWidth, window.innerHeight) * 1.5;
        const gHeight = Math.max(window.innerWidth, window.innerHeight) * 1.5;

        const maxX = gWidth - window.innerWidth;
        const maxY = gHeight - window.innerHeight;

        const targetX = Math.min(0, Math.max(-maxX, touchStartRef.current.currentX + deltaX * 1.2));
        const targetY = Math.min(0, Math.max(-maxY, touchStartRef.current.currentY + deltaY * 1.2));

        targetRef.current = { x: targetX, y: targetY };
      }
    };

    const handleTouchEnd = () => {
      touchStartRef.current = null;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    // Viscous Camera Loop with Auto-Drift & Smooth Zoom Lerp
    const loop = () => {
      // Gentle slow auto-drift to the right
      autoDriftXRef.current += autoPanSpeed;

      const current = currentRef.current;
      const target = targetRef.current;

      const nextX = lerp(current.x, target.x, easeFactor);
      const nextY = lerp(current.y, target.y, easeFactor);

      currentRef.current = { x: nextX, y: nextY };
      setCoords({ x: nextX, y: nextY });

      // Smooth zoom scale interpolation
      currentZoomRef.current = lerp(currentZoomRef.current, targetZoomRef.current, 0.1);
      setZoomScale(currentZoomRef.current);

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('resize', updateBounds);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      cancelAnimationFrame(rafId);
    };
  }, [easeFactor, autoPanSpeed]);

  return {
    cameraX: coords.x,
    cameraY: coords.y,
    zoomScale,
    setZoom,
    zoomIn,
    zoomOut,
    resetZoom,
    galleryWidth: gallerySize.width,
    galleryHeight: gallerySize.height
  };
}
