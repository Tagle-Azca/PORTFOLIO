'use client';

import { useMediaQuery } from './useMediaQuery';

/** True on devices with a hovering, precise pointer (mouse or trackpad). */
export function useFinePointer(): boolean {
  return useMediaQuery('(hover: hover) and (pointer: fine)');
}
