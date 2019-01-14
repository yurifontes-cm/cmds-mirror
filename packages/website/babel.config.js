const moduleResolverPlugin = [
    'module-resolver',
    {
        alias: {
            '~components': './src/components'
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
                        isTSX: true
                    }
                ],
                [
                    '@babel/preset-env',
                    {
                        useBuiltIns: 'entry',
                    }
                ],
                '@babel/preset-react'
            ],
            sourceMap: 'inline',
            plugins: [moduleResolverPlugin, '@babel/plugin-proposal-class-properties', '@babel/plugin-proposal-object-rest-spread'],
            ignore: ['node_modules/(?!(@cm-utils/.+/.*?\\.js$))']
        },
        legacy: {
            presets: [
                [
                    'env',
                    {
                        modules: false,
                        useBuiltIns: 'entry',
                    }
                ]
            ]
        }
    },

    presets: [
        [
            '@babel/preset-typescript',
            {
                allExtensions: true,
                isTSX: true
            }
        ],
        [
            '@babel/preset-env',
            {
                modules: false,
                useBuiltIns: 'entry',
            }
        ],
        '@babel/preset-react'
    ],

    plugins: [moduleResolverPlugin, '@babel/plugin-proposal-class-properties', '@babel/plugin-proposal-object-rest-spread'],
    ignore: ['node_modules/(?!(@cm-utils/.+/.*?\\.js$))']
};

module.exports = config;
