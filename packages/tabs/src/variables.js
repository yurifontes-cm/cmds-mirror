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
        id: '$cmds-tabs-tab-spacing-right',
        value: '$cmds-g-space-micro',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-tabs-tab-label-border-thickness',
        value: '5',
        category: categories.size,
    },
    {
        id: '$cmds-tabs-tab-label-font-size',
        value: '$cmds-g-font-size',
        category: categories.type,
    },
    {
        id: '$cmds-tabs-tab-label-spacing-vertical',
        value: '$cmds-g-space-tiny',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-tabs-tab-title-active-font-weight',
        value: '$cmds-g-font-weight-bold',
        category: categories.type,
        displayProperty: 'font-weight',
    },
    {
        id: '$cmds-tabs-panel-spacing-above',
        value: '$cmds-g-space-small',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-tabs-tab-label-spacing-horizontal',
        value: '$cmds-g-space-small',
        category: categories.spacing,
        displayProperty: 'padding',
    },
];

module.exports = variables;
