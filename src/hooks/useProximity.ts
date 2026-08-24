import { useEffect, useState } from 'react';
import type { RefObject } from 'react';
import { getDistance, clamp } from '../utils/lerp';

interface ProximityResult {
  distance: number;
  isNear: boolean;
  proximityFactor: number; // 0 (far) to 1 (cursor right on center)
  proximityScale: number; // 1.0 to 1.15 smooth boost
  pushOffsetX: number;   // Subtle magnet push/pull effect
  pushOffsetY: number;
}

export function useProximity(
  elementRef: RefObject<HTMLElement | null>,
  mouseRawX: number,
  mouseRawY: number,
  maxRadius = 280
): ProximityResult {
  const [proximity, setProximity] = useState<ProximityResult>({
    distance: 9999,
    isNear: false,
    proximityFactor: 0,
    proximityScale: 1,
    pushOffsetX: 0,
    pushOffsetY: 0
  });

  useEffect(() => {
    if (!elementRef.current) return;

    const rect = elementRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distance = getDistance(mouseRawX, mouseRawY, centerX, centerY);

    if (distance > maxRadius) {
      setProximity({
        distance,
        isNear: false,
        proximityFactor: 0,
        proximityScale: 1,
        pushOffsetX: 0,
        pushOffsetY: 0
      });
      return;
    }

    // Factor from 0 (at maxRadius) to 1 (at center)
    const factor = clamp(1 - distance / maxRadius, 0, 1);
    
    // Non-linear cubic easing for smooth proximity ramp-up
    const smoothedFactor = Math.pow(factor, 1.8);

    // Scale increment up to +0.15 max
    const scaleBoost = 1 + smoothedFactor * 0.15;

    // Slight magnetic attraction or subtle shift towards cursor direction
    const deltaX = mouseRawX - centerX;
    const deltaY = mouseRawY - centerY;
    const pushX = (deltaX / maxRadius) * 12 * smoothedFactor;
    const pushY = (deltaY / maxRadius) * 12 * smoothedFactor;

    setProximity({
      distance,
      isNear: distance < maxRadius,
      proximityFactor: smoothedFactor,
      proximityScale: scaleBoost,
      pushOffsetX: pushX,
      pushOffsetY: pushY
    });
  }, [elementRef, mouseRawX, mouseRawY, maxRadius]);

  return proximity;
}
