import { useEffect, useRef, useState, useCallback } from 'react';
import { lerp, clamp } from '../utils/lerp';

interface HybridGlobeOptions {
  autoPanSpeed?: number;
  easeFactor?: number;
}

interface TransformState {
  cameraX: number;
  cameraY: number;
  autoDriftX: number;
  rotX: number;
  rotY: number;
  zoomScale: number;
}

export function use3DGlobe(options: HybridGlobeOptions = {}) {
  const { autoPanSpeed = 1.8, easeFactor = 0.06 } = options;

  const [galleryWidth, setGalleryWidth] = useState(2000);

  // Single Batched State Object to eliminate multi-setState re-render lag
  const [transform, setTransform] = useState<TransformState>({
    cameraX: 0,
    cameraY: 0,
    autoDriftX: 0,
    rotX: 0,
    rotY: 0,
    zoomScale: 1.0
  });

  const currentCameraRef = useRef({ x: 0, y: 0 });
  const autoDriftXRef = useRef(0);
  const mouseNormRef = useRef({ x: 0, y: 0 });

  const targetRotX = useRef(0);
  const targetRotY = useRef(0);
  const currentRotX = useRef(0);
  const currentRotY = useRef(0);

  const targetZoom = useRef(1.0); // Default 1.0 (Initial View: Scattered Landscape)
  const currentZoom = useRef(1.0);

  const isDragging = useRef(false);
  const dragStart = useRef({ x: 0, y: 0, rotX: 0, rotY: 0 });

  const setZoom = useCallback((val: number) => {
    targetZoom.current = clamp(val, 0.45, 1.6);
  }, []);

  const zoomIn = useCallback(() => {
    setZoom(targetZoom.current + 0.3);
  }, [setZoom]);

  const zoomOut = useCallback(() => {
    setZoom(targetZoom.current - 0.3);
  }, [setZoom]);

  const resetZoom = useCallback(() => {
    setZoom(1.0);
  }, [setZoom]);

  const toggle3DGlobe = useCallback(() => {
    if (targetZoom.current <= 0.65) {
      setZoom(1.0); // Switch to initial scattered view
    } else {
      setZoom(0.48); // Unzoom into 3D Globe Earth
    }
  }, [setZoom]);

  useEffect(() => {
    let rafId: number;

    const updateBounds = () => {
      const vmax = Math.max(window.innerWidth, window.innerHeight);
      setGalleryWidth(vmax * 1.5);
    };

    updateBounds();
    window.addEventListener('resize', updateBounds, { passive: true });

    // Mouse Movement Tracking
    const handleMouseMove = (e: MouseEvent) => {
      mouseNormRef.current = {
        x: e.clientX / window.innerWidth - 0.5,
        y: e.clientY / window.innerHeight - 0.5
      };

      if (isDragging.current) {
        const deltaX = e.clientX - dragStart.current.x;
        const deltaY = e.clientY - dragStart.current.y;
        targetRotY.current = dragStart.current.rotY + deltaX * 0.35;
        targetRotX.current = clamp(dragStart.current.rotX - deltaY * 0.35, -60, 60);
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest('button, a')) return;
      isDragging.current = true;
      dragStart.current = {
        x: e.clientX,
        y: e.clientY,
        rotX: currentRotX.current,
        rotY: currentRotY.current
      };
    };

    const handleMouseUp = () => {
      isDragging.current = false;
    };

    // Scroll Wheel Zoom
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = -e.deltaY * 0.0015;
      targetZoom.current = clamp(targetZoom.current + delta, 0.45, 1.6);
    };

    // Touch Support for Mobile Drag & Pinch Zoom
    let initialTouchNorm = { x: 0, y: 0 };
    let initialPinchDist = 0;
    let initialPinchZoom = 1.0;

    const getTouchDistance = (touches: TouchList) => {
      const dx = touches[0].clientX - touches[1].clientX;
      const dy = touches[0].clientY - touches[1].clientY;
      return Math.hypot(dx, dy);
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDragging.current = true;
        dragStart.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
          rotX: currentRotX.current,
          rotY: currentRotY.current
        };
        initialTouchNorm = { ...mouseNormRef.current };
      } else if (e.touches.length === 2) {
        isDragging.current = false;
        initialPinchDist = getTouchDistance(e.touches);
        initialPinchZoom = targetZoom.current;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1 && isDragging.current) {
        const deltaX = e.touches[0].clientX - dragStart.current.x;
        const deltaY = e.touches[0].clientY - dragStart.current.y;

        // 1. Pan 2D Camera on Touch Drag
        mouseNormRef.current = {
          x: clamp(initialTouchNorm.x - (deltaX / window.innerWidth) * 1.5, -0.6, 0.6),
          y: clamp(initialTouchNorm.y - (deltaY / window.innerHeight) * 1.5, -0.6, 0.6)
        };

        // 2. Rotate 3D Globe on Touch Drag
        targetRotY.current = dragStart.current.rotY + deltaX * 0.45;
        targetRotX.current = clamp(dragStart.current.rotX - deltaY * 0.45, -60, 60);
      } else if (e.touches.length === 2 && initialPinchDist > 0) {
        // 3. Pinch to Zoom
        const dist = getTouchDistance(e.touches);
        const ratio = dist / initialPinchDist;
        const deltaZoom = (ratio - 1) * 1.2;
        targetZoom.current = clamp(initialPinchZoom + deltaZoom, 0.45, 1.6);
      }
    };

    const handleTouchEnd = () => {
      isDragging.current = false;
      initialPinchDist = 0;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);

    // Continuous Animation Frame Loop
    const loop = () => {
      // 1. Continuously accumulate rightward drift (autoPanSpeed = 1.8)
      autoDriftXRef.current += autoPanSpeed;

      const vmax = Math.max(window.innerWidth, window.innerHeight);
      const gWidth = vmax * 1.5;
      const gHeight = vmax * 1.5;
      const rangeX = gWidth - window.innerWidth;
      const rangeY = gHeight - window.innerHeight;

      // 2. Compute camera pan target relative to center
      const targetX = -mouseNormRef.current.x * rangeX;
      const targetY = -mouseNormRef.current.y * rangeY;

      currentCameraRef.current = {
        x: lerp(currentCameraRef.current.x, targetX, easeFactor),
        y: lerp(currentCameraRef.current.y, targetY, easeFactor)
      };

      // 3. Continuous 3D rotation when not dragging
      if (!isDragging.current) {
        targetRotY.current += 0.25;
        targetRotX.current = lerp(targetRotX.current, -mouseNormRef.current.y * 25, 0.05);
      }

      currentRotX.current = lerp(currentRotX.current, targetRotX.current, easeFactor);
      currentRotY.current = lerp(currentRotY.current, targetRotY.current, easeFactor);
      currentZoom.current = lerp(currentZoom.current, targetZoom.current, 0.1);

      // Single batched state mutation per frame
      setTransform({
        cameraX: currentCameraRef.current.x,
        cameraY: currentCameraRef.current.y,
        autoDriftX: autoDriftXRef.current,
        rotX: currentRotX.current,
        rotY: currentRotY.current,
        zoomScale: currentZoom.current
      });

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('resize', updateBounds);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      cancelAnimationFrame(rafId);
    };
  }, [autoPanSpeed, easeFactor]);

  return {
    cameraX: transform.cameraX,
    cameraY: transform.cameraY,
    autoDriftX: transform.autoDriftX,
    galleryWidth,
    rotX: transform.rotX,
    rotY: transform.rotY,
    zoomScale: transform.zoomScale,
    setZoom,
    zoomIn,
    zoomOut,
    resetZoom,
    toggle3DGlobe
  };
}
