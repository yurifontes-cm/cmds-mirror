const moduleResolverPlugin = [
    'module-resolver',
    {
        alias: {
            '~components': './src/components',
            '~writing': './src/writing',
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
                        corejs: 3,
                    }
                ],
                '@babel/preset-react'
            ],
            sourceMap: 'inline',
            plugins: [moduleResolverPlugin, 
                '@babel/plugin-proposal-class-properties', 
                '@babel/plugin-proposal-object-rest-spread'
            ],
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
                corejs: 3,
                targets: {
                    browsers: ['ie 11', 'last 2 versions'],
                }
            }
        ],
        '@babel/preset-react'
    ],

    plugins: [
        moduleResolverPlugin, 
        '@babel/plugin-proposal-class-properties', 
        '@babel/plugin-proposal-object-rest-spread'
    ],
};

module.exports = config;
