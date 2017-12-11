const cwd = process.cwd();

module.exports = {
    rootDir: cwd,
    globals: {
        window: true,
    },
    moduleNameMapper: {
        '^.+\\.(css|less|scss)$': 'identity-obj-proxy',
    },
    setupTestFrameworkScriptFile: '../../test/testSetup.js',
    // "testResultsProcessor": "jest-teamcity-reporter",
    snapshotSerializers: ['enzyme-to-json/serializer'],
};
