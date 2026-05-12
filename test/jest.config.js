const cwd = process.cwd();

module.exports = {
    rootDir: cwd,
    verbose: true,
    // testEnvironment: 'jsdom',
    globals: {
        window: true,
        page: true,
        browser: true,
        jestPuppeteer: true
    },
    moduleNameMapper: {
        '^.+\\.(css|less|scss)$': '<rootDir>/../../test/styleMock.js'
    },
    moduleFileExtensions: ['js', 'jsx', 'ts', 'tsx'],
    transform: {
        '^.+\\.(j|t)sx?$': 'babel-jest'
    },
    globals: {
        window: true,
        page: true,
        browser: true,
        jestPuppeteer: true
    },
    testEnvironment: 'jsdom',
    testResultsProcessor: 'jest-teamcity-reporter',
    transformIgnorePatterns: ['/.+/.+/node_modules/(?!(@cm-utils/.+/.*?\\.js$))'],
    setupFilesAfterEnv: ['../../test/rtl.testSetup.js'],

    // setupFilesAfterEnv: ['./rtl.testSetup.js'], // react test lib

};
