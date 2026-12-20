// Playwright config for the perf/ harness. Its tests end in .pw.mjs instead of .spec.ts, so the
// site's own TypeScript build and test runners do not pick them up.
export default { testMatch: /\.pw\.mjs$/ };
