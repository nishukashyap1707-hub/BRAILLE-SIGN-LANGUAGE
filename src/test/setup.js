import '@testing-library/jest-dom/vitest';
import {afterEach, beforeEach, vi} from 'vitest';
import {cleanup} from '@testing-library/react';

// jsdom does not have IntersectionObserver (used by the Reveal animation component)
globalThis.IntersectionObserver = class {
  observe() {}
  disconnect() {}
  unobserve() {}
};

beforeEach(() => localStorage.clear());
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});
