

const cwd = process.cwd();

const isRoot = !cwd.includes('packages');

const pathToRoot = isRoot ? '.' : '../..'

// necessary because Lerna symlinking and jest+react hooks do not play nice
const testModuleResolvers = [
    'module-resolver',
    {
        alias: {
            'react': `${pathToRoot}/node_modules/react`,
        }
    }
];

const config = {
    env: {
        test: {
            presets: [
                [
                    '@babel/preset-typescript',
                    {
                        allExtensions: true,
                        isTSX: true,
                    },
                ],
                [
                    '@babel/preset-env',
                    {
                        useBuiltIns: 'entry',
                        targets: {
                            browsers: ['Chrome >= 60', 'Safari >= 10.1', 'iOS >= 10.3', 'Firefox >= 54', 'Edge >= 15'],
                        },
                    },
                ],
                '@babel/preset-react',
            ],
            sourceMap: 'inline',
            plugins: [
                testModuleResolvers,
                '@babel/plugin-proposal-class-properties', '@babel/plugin-proposal-object-rest-spread'],
            ignore: ['node_modules/(?!(@cm-utils/.+/.*?\\.js$))'],
        },
        legacy: {
            presets: [
                [
                    'env',
                    {
                        modules: false,
                        useBuiltIns: 'entry',
                        targets: {
                            browsers: ['> 1%', 'last 2 versions', 'Firefox ESR'],
                        },
                    },
                ],
            ],
        },
    },

    presets: [
        [
            '@babel/preset-typescript',
            {
                allExtensions: true,
                isTSX: true,
            },
        ],
        [
            '@babel/preset-env',
            {
                modules: false,
                useBuiltIns: 'entry',
                targets: {
                    browsers: ['Chrome >= 60', 'Safari >= 10.1', 'iOS >= 10.3', 'Firefox >= 54', 'Edge >= 15'],
                },
            },
        ],
        '@babel/preset-react',
    ],

    plugins: ['@babel/plugin-proposal-class-properties', '@babel/plugin-proposal-object-rest-spread', 'transform-react-remove-prop-types'],
    ignore: ['node_modules/(?!(@cm-utils/.+/.*?\\.js$))'],
};

module.exports = config;
