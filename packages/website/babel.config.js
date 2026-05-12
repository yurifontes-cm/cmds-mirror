const moduleResolverPlugin = [
    'module-resolver',
    {
        alias: {
            '~components': './src/components',
            '~writing': './src/Writing',
            '~foundation': './src/Foundation',
            '~examples': './src/ComponentExamples',
            '~layout': './src/Layout',
            '~overview': './src/Overview',
        },
    },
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
                        corejs: 3,
                    },
                ],
                '@babel/preset-react',
            ],
            sourceMap: 'inline',
            plugins: [moduleResolverPlugin],
            // ignore: ['node_modules/(?!(@cm-utils/.+/.*?\\.js$))']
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
                corejs: 3,
                targets: {
                    browsers: ['last 2 versions'],
                },
            },
        ],
        '@babel/preset-react',
    ],

    plugins: [moduleResolverPlugin],
};

module.exports = config;
