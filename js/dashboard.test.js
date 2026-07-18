import { describe, test, expect } from 'vitest';
import {
  getGreeting,
  buildGreetingMessage,
  normalizeURL,
  isDuplicateTask,
} from './script.js';

describe('getGreeting', () => {
  test('returns Good Morning for hours between 5 and 11 inclusive', () => {
    expect(getGreeting(5)).toBe('Good Morning');
    expect(getGreeting(8)).toBe('Good Morning');
    expect(getGreeting(11)).toBe('Good Morning');
  });

  test('returns Good Afternoon for hours between 12 and 17 inclusive', () => {
    expect(getGreeting(12)).toBe('Good Afternoon');
    expect(getGreeting(15)).toBe('Good Afternoon');
    expect(getGreeting(17)).toBe('Good Afternoon');
  });

  test('returns Good Evening for hours between 18 and 4 inclusive', () => {
    expect(getGreeting(18)).toBe('Good Evening');
    expect(getGreeting(23)).toBe('Good Evening');
    expect(getGreeting(0)).toBe('Good Evening');
    expect(getGreeting(4)).toBe('Good Evening');
  });
});

describe('buildGreetingMessage', () => {
  test('includes username when provided', () => {
    expect(buildGreetingMessage(8, 'Rayyan')).toBe('Good Morning, Rayyan!');
    expect(buildGreetingMessage(14, 'Alisa')).toBe('Good Afternoon, Alisa!');
  });

  test('excludes username when empty or absent', () => {
    expect(buildGreetingMessage(8, '')).toBe('Good Morning!');
    expect(buildGreetingMessage(20, null)).toBe('Good Evening!');
  });
});

describe('normalizeURL', () => {
  test('prepends https:// when protocol is missing', () => {
    expect(normalizeURL('google.com')).toBe('https://google.com');
    expect(normalizeURL('example.org/path')).toBe('https://example.org/path');
  });

  test('retains existing http:// or https:// protocol', () => {
    expect(normalizeURL('http://mywebsite.com')).toBe('http://mywebsite.com');
    expect(normalizeURL('https://mywebsite.com')).toBe('https://mywebsite.com');
    expect(normalizeURL('HTTP://uppercase.com')).toBe('HTTP://uppercase.com');
  });

  test('trims whitespace', () => {
    expect(normalizeURL('   example.com   ')).toBe('https://example.com');
  });
});

describe('isDuplicateTask', () => {
  const mockTasks = [
    { text: 'Beli susu', completed: false },
    { text: 'Belajar Coding', completed: true },
  ];

  test('returns true for case-insensitive exact matches', () => {
    expect(isDuplicateTask('beli susu', mockTasks)).toBe(true);
    expect(isDuplicateTask('BELAJAR CODING', mockTasks)).toBe(true);
  });

  test('returns true for matches with leading/trailing spaces', () => {
    expect(isDuplicateTask('  beli susu  ', mockTasks)).toBe(true);
  });

  test('returns false for non-matching tasks', () => {
    expect(isDuplicateTask('Beli kopi', mockTasks)).toBe(false);
    expect(isDuplicateTask('Belajar', mockTasks)).toBe(false);
  });
});
