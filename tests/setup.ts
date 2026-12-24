import '@testing-library/jest-dom/vitest'
import { Storage } from 'happy-dom'

// Node 25+ ships its own global localStorage/sessionStorage, which hide
// happy-dom's. Without a --localstorage-file flag, Node's version is
// unusable, so the ThemeToggle tests fail with "localStorage.clear is not
// a function". Put happy-dom's in-memory storage back on every Node version.
for (const name of ['localStorage', 'sessionStorage'] as const) {
  Object.defineProperty(globalThis, name, {
    value: new Storage(),
    configurable: true,
    writable: true,
  })
}
