const docs = [
    {
        description:
            'The main button that is used as Call to Actions (CTAs) or [form submit buttons](/buttons/form-submit).',
        methods: [],
        props: {
            hasArrowIcon: {
                type: { name: 'bool' },
                required: false,
                description:
                    'Adds an arrow to a button to indicate progress to the next step.',
            },
            isDanger: {
                type: { name: 'bool' },
                required: false,
                description:
                    'Colors a button red to indicate a high risk action.',
            },
            isSecondary: {
                type: { name: 'bool' },
                required: false,
                description: 'Colors a button grey for less important actions.',
            },
            qaHook: {
                type: { name: 'string' },
                required: false,
                description: 'Adds a unique hook for automated tests.',
            },
            size: {
                type: {
                    name: 'enum',
                    value: [
                        { value: 'SPACING_SCALE.small', computed: true },
                        { value: 'SPACING_SCALE.large', computed: true },
                    ],
                },
                required: false,
                description: 'The size of the button.',
            },
            text: {
                type: { name: 'string' },
                required: true,
                description:
                    'The button text, which clearly describes the action.',
            },
            url: {
                type: { name: 'string' },
                required: false,
                description:
                    'Makes a button a link and the provided string should be a URL.',
            },
        },
        name: 'Button',
    },
];
module.exports = { docs };
