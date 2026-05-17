const categories = {
    color: 'Color',
    type: 'Typography',
    size: 'Size',
    spacing: 'Spacing',
    border: 'Border',
    shadow: 'Shadow',
    layer: 'Layers',
    motion: 'Motion',
};

const variables = [
    {
        id: '$cmds-icon-size-tiny',
        value: '8',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-icon-size-small',
        value: '16',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-icon-size-base',
        value: '24',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-icon-size-medium',
        value: '32',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-icon-size-x-large',
        value: '64',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-multi-state-icon-tick-transition',
        value: '$cmds-g-transition-base',
        category: categories.motion,
        displayProperty: 'transition',
    },
    {
        id: '$cmds-multi-state-icon-tick-delay',
        value: '0.5s',
        category: categories.motion,
        displayProperty: 'transition-delay',
    },
];

module.exports = variables;
