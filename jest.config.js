module.exports = {
  testEnvironment: 'jsdom',
  testMatch: ['**/tests/**/*.test.js'],
  collectCoverageFrom: [
    'advanced-html-css/**/script.js',
    'advanced-html-css/**/solution/solution.js',
    '!**/node_modules/**',
  ],
};
