// Unit-тесты в jsdom; e2e/ гоняет Playwright, Jest его не трогает
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testPathIgnorePatterns: ['/node_modules/', '/e2e/'],
  // Картинки и стили в тестах не нужны — подменяем заглушками
  moduleNameMapper: {
    '\\.(svg|png|jpg)$': '<rootDir>/test/fileMock.cjs',
    '\\.css$': '<rootDir>/test/fileMock.cjs',
    // ЛР12: d3 v7 по умолчанию ESM — Jest берёт его готовую UMD-сборку
    '^d3$': '<rootDir>/node_modules/d3/dist/d3.min.js',
  },
}
