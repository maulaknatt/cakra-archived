import { useState, useEffect } from 'react';

export interface CursorState {
  text: string;
  variant: 'default' | 'hover-photo' | 'hover-link' | 'active';
  isHovered: boolean;
}

let globalCursorState: CursorState = {
  text: '',
  variant: 'default',
  isHovered: false
};

const listeners = new Set<(state: CursorState) => void>();

export function setCursorState(state: Partial<CursorState>) {
  globalCursorState = { ...globalCursorState, ...state };
  listeners.forEach(fn => fn(globalCursorState));
}

export function resetCursorState() {
  globalCursorState = { text: '', variant: 'default', isHovered: false };
  listeners.forEach(fn => fn(globalCursorState));
}

export function useSmoothCursor() {
  const [cursor, setCursor] = useState<CursorState>(globalCursorState);

  useEffect(() => {
    const handleChange = (newState: CursorState) => {
      setCursor(newState);
    };
    listeners.add(handleChange);
    return () => {
      listeners.delete(handleChange);
    };
  }, []);

  return cursor;
}
