import { useEffect } from 'react';

/**
 * ScrollWarp no-op: mutating CSS variables on <html> during scroll causes
 * whole-document style recalculation every frame on integrated GPUs.
 */
export function ScrollWarp() {
  useEffect(() => {
    document.documentElement.style.removeProperty('--warp-skew');
    document.documentElement.style.removeProperty('--warp-stretch');
  }, []);
  return null;
}
