const cwd = process.cwd();

module.exports = {
    rootDir: cwd,
    verbose: true,
    // testEnvironment: 'jsdom',
    globals: {
        window: true,
        page: true,
        browser: true,
        jestPuppeteer: true,
    },
    moduleNameMapper: {
        '^.+\\.(css|less|scss)$': '<rootDir>/../../test/styleMock.js',
        '^react-markdown$': '<rootDir>/__mocks__/react-markdown.js',
    },
    moduleFileExtensions: ['js', 'jsx', 'ts', 'tsx'],
    transform: {
        '^.+\\.(j|t)sx?$': 'babel-jest',
    },
    globals: {
        window: true,
        page: true,
        browser: true,
        jestPuppeteer: true,
    },
    transformIgnorePatterns: ['/.+/.+/node_modules/(?!(@cmds/.+/.*?\\.js$))'],
    setupFilesAfterEnv: ['./rtl.testSetup.js'],
    testMatch: ['**/src/**/*.spec.js'],
    // setupFilesAfterEnv: ['./rtl.testSetup.js'], // react test lib
};
