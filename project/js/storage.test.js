/**
 * Unit tests for Local Storage Helpers (Task 2.1)
 * Tests: isStorageAvailable, saveToStorage, loadFromStorage, showStorageWarning
 */
import { describe, test, expect, beforeAll, beforeEach, afterAll, vi } from 'vitest';
import {
  STORAGE_KEYS,
  TIMER_DURATION,
  isStorageAvailable,
  saveToStorage,
  loadFromStorage,
  showStorageWarning,
} from './script.js';

// ── localStorage MOCK SETUP ───────────────────────────────────────────────────
// Node.js 26 exposes a non-functional experimental localStorage global that
// shadows jsdom's working Storage instance. We inject an in-memory mock via
// vi.stubGlobal so all tests can use the Storage API reliably.

function createLocalStorageMock() {
  let store = {};
  return {
    getItem: (key) => store[key] ?? null,
    setItem: (key, value) => { store[key] = String(value); },
    removeItem: (key) => { delete store[key]; },
    clear: () => { store = {}; },
    key: (i) => Object.keys(store)[i] ?? null,
    get length() { return Object.keys(store).length; },
  };
}

const localStorageMock = createLocalStorageMock();

beforeAll(() => {
  vi.stubGlobal('localStorage', localStorageMock);
});

afterAll(() => {
  vi.unstubAllGlobals();
});

// ── CONSTANTS ─────────────────────────────────────────────────────────────────

describe('STORAGE_KEYS', () => {
  test('has the correct keys', () => {
    expect(STORAGE_KEYS.TASKS).toBe('tasks');
    expect(STORAGE_KEYS.LINKS).toBe('quickLinks');
    expect(STORAGE_KEYS.THEME).toBe('theme');
    expect(STORAGE_KEYS.USERNAME).toBe('username');
  });
});

describe('TIMER_DURATION', () => {
  test('equals 1500 seconds (25 minutes)', () => {
    expect(TIMER_DURATION).toBe(1500);
  });
});

// ── isStorageAvailable ────────────────────────────────────────────────────────

describe('isStorageAvailable', () => {
  test('returns true when localStorage is available (jsdom)', () => {
    expect(isStorageAvailable()).toBe(true);
  });

  test('returns false when localStorage throws on setItem', () => {
    const spy = vi.spyOn(localStorage, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });
    expect(isStorageAvailable()).toBe(false);
    spy.mockRestore();
  });
});

// ── saveToStorage / loadFromStorage ──────────────────────────────────────────

describe('loadFromStorage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('returns defaultValue when key does not exist', () => {
    expect(loadFromStorage('nonexistent', [])).toEqual([]);
    expect(loadFromStorage('nonexistent', null)).toBeNull();
  });

  test('returns defaultValue when stored JSON is corrupt', () => {
    localStorage.setItem('badKey', '{not valid json}');
    expect(loadFromStorage('badKey', 'fallback')).toBe('fallback');
  });

  test('returns parsed value when key exists with valid JSON', () => {
    localStorage.setItem('testKey', JSON.stringify({ a: 1 }));
    expect(loadFromStorage('testKey', null)).toEqual({ a: 1 });
  });
});

describe('saveToStorage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('saves a value that can be retrieved with loadFromStorage', () => {
    saveToStorage('myKey', { hello: 'world' });
    expect(loadFromStorage('myKey', null)).toEqual({ hello: 'world' });
  });

  test('saves an array correctly', () => {
    const tasks = [{ id: '1', text: 'Test', completed: false, createdAt: 1000 }];
    saveToStorage(STORAGE_KEYS.TASKS, tasks);
    expect(loadFromStorage(STORAGE_KEYS.TASKS, [])).toEqual(tasks);
  });

  test('calls showStorageWarning when localStorage.setItem throws', () => {
    // Create a mock DOM banner
    document.body.innerHTML = '<div id="storage-warning" class="hidden"></div>';
    const spy = vi.spyOn(localStorage, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });
    saveToStorage('someKey', 'value');
    const banner = document.getElementById('storage-warning');
    expect(banner.classList.contains('hidden')).toBe(false);
    spy.mockRestore();
  });
});

// ── showStorageWarning ────────────────────────────────────────────────────────

describe('showStorageWarning', () => {
  test('removes the "hidden" class from #storage-warning', () => {
    document.body.innerHTML = '<div id="storage-warning" class="hidden"></div>';
    showStorageWarning();
    expect(document.getElementById('storage-warning').classList.contains('hidden')).toBe(false);
  });

  test('does not throw when #storage-warning element is absent', () => {
    document.body.innerHTML = '';
    expect(() => showStorageWarning()).not.toThrow();
  });
});
