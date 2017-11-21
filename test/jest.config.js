// eslint-ignore immutable/no-mutation
module.exports = {
    globals: {
        window: true,
    },
    moduleNameMapper: {
        '^.+\\.(css|less|scss)$': 'identity-obj-proxy',
    },
    // "testResultsProcessor": "jest-teamcity-reporter",
    snapshotSerializers: ['enzyme-to-json/serializer'],
};
