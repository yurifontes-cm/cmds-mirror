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
    transformIgnorePatterns: ['/.+/.+/node_modules/(?!(@cm-utils/.+/.*?\\.js$))'],
    setupFilesAfterEnv: ['./rtl.testSetup.js'],
    testMatch: ['**/src/**/*.spec.js'],
    // setupFilesAfterEnv: ['./rtl.testSetup.js'], // react test lib

};
