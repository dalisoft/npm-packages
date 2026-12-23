/**
 * DO NOT TOUCH
 * THIS IS TESTING CONSTANT
 */
/** @type {import('vitest').BenchRunOptions} */
export const config = {
  iterations: 1_000_000,
  now: process.now,
  throws: true,
  warmupIterations: 1_000
};

export const handler = () => {
  return 1 + (1 * 2) / 2 + 1;
};
