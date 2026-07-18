/**
 * Test setup file for Vitest + jsdom on Node.js 26+.
 *
 * Node.js 26 exposes an experimental `localStorage` global that is
 * non-functional (requires --localstorage-file flag). Vitest's jsdom
 * environment creates a working Storage instance in `window.localStorage`,
 * but Node's pre-existing globalThis.localStorage shadows it.
 *
 * This setup file forcefully replaces globalThis.localStorage and
 * globalThis.sessionStorage with the jsdom window versions so all
 * tests can use the Storage API normally.
 */

// At this point we are running inside the jsdom environment, so
// `window` is available and `window.localStorage` is jsdom's functional
// Storage instance.
const jsdomLocalStorage = window.localStorage;
const jsdomSessionStorage = window.sessionStorage;

// Unconditionally override the (possibly broken) Node.js 26 globalThis
// versions with jsdom's functional implementations.
Object.defineProperty(globalThis, 'localStorage', {
  value: jsdomLocalStorage,
  writable: true,
  configurable: true,
});

Object.defineProperty(globalThis, 'sessionStorage', {
  value: jsdomSessionStorage,
  writable: true,
  configurable: true,
});
