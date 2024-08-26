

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
                            browsers: ['> 1%', 'last 2 versions']
                        },
                    },
                ],
                '@babel/preset-react',
            ],
            sourceMap: 'inline',
            plugins: [
                testModuleResolvers,
                '@babel/plugin-transform-class-properties'],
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
                            browsers: ['> 1%', 'last 2 versions'],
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
                    browsers: ['last 2 versions'],
                },
            },
        ],
        '@babel/preset-react',
    ],

    plugins: ['@babel/plugin-transform-class-properties', 'transform-react-remove-prop-types'],
    ignore: ['node_modules/(?!(@cm-utils/.+/.*?\\.js$))'],
};

module.exports = config;
