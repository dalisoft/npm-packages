import { defineConfig } from 'vitest/config';

// Vitest 5 runs benchmarks inside tests (default 60s timeout); the
// 1M-iteration comparison groups need longer
const benchTimeoutMilliseconds = 30 * 60 * 1000;

export default defineConfig({
  test: {
    testTimeout: benchTimeoutMilliseconds
  }
});
