const cwd = process.cwd();

module.exports = {
    rootDir: cwd,
    testURL: 'http://localhost',
    testEnvironment: 'node',
    preset: 'jest-puppeteer',
    globals: {
        window: true,
        page: true,
        browser: true
    },
    moduleNameMapper: {
        '^.+\\.(css|less|scss)$': 'identity-obj-proxy',
    },
    transformIgnorePatterns: ['/.+/.+/node_modules/(?!(@cm-utils/.+/.*?\\.js$))'],
    setupTestFrameworkScriptFile: '../../test/testSetup.js',
    snapshotSerializers: ['enzyme-to-json/serializer'],
};
