const cwd = process.cwd();

console.log('what is the cwd', cwd);
module.exports = {
    rootDir: cwd,
    globals: {
        window: true,
    },
    moduleNameMapper: {
        '^.+\\.(css|less|scss)$': 'identity-obj-proxy',
    },
    transformIgnorePatterns: ['/.+/.+/node_modules/(?!(@cm-utils/.+/.*?\\.js$))'],
    setupTestFrameworkScriptFile: '../../test/testSetup.js',
    snapshotSerializers: ['enzyme-to-json/serializer'],
};
