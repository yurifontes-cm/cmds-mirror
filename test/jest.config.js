const cwd = process.cwd();

module.exports = {
    rootDir: cwd,
    testURL: 'http://localhost',
    testEnvironment: 'jsdom',
    globals: {
        window: true,
        page: true,
        browser: true,
        jestPuppeteer: true
    },
    moduleNameMapper: {
        '^.+\\.(css|less|scss)$': 'identity-obj-proxy'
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
    testResultsProcessor: 'jest-teamcity-reporter',
    transformIgnorePatterns: ['/.+/.+/node_modules/(?!(@cm-utils/.+/.*?\\.js$))'],
    setupTestFrameworkScriptFile: '../../test/testSetup.js',
    snapshotSerializers: ['enzyme-to-json/serializer'],
    setupFilesAfterEnv: ['./rtl.testSetup.js'], // react test lib
};
