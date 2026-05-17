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
        id: '$cmds-sub-navigation-item-active-font-weight',
        value: '$cmds-g-font-weight-bold',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-sub-navigation-group-title-spacing',
        value: '$cmds-g-space-small',
        displayProperty: 'padding',
        category: categories.size,
    },
    {
        id: '$cmds-sub-navigation-group-spacing-between',
        value: '$cmds-g-space-small',
        displayProperty: 'padding',
        category: categories.size,
    },
    {
        id: '$cmds-sub-navigation-menu-spacing-bottom',
        value: '$cmds-g-space-regular',
        displayProperty: 'padding',
        category: categories.size,
    },
    {
        id: '$cmds-sub-navigation-general-breakpoint-small',
        value: '520',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-sub-navigation-general-breakpoint-medium',
        value: '601',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-sub-navigation-general-breakpoint-large',
        value: '768',
        category: categories.size,
        displayProperty: 'padding',
    },
];

module.exports = variables;
