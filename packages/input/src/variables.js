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
        id: '$cmds-input-background-color',
        value: '$cmds-g-form-background-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-input-text-color',
        value: '$cmds-g-form-text-color',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-input-border-color',
        value: '$cmds-g-form-border-color',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-input-hover-border-color',
        value: '$cmds-g-form-hover-border-color',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-input-hover-shadow-color',
        value: '$cmds-g-form-hover-shadow-color',
        category: categories.color,
        displayProperty: 'background',
    },


    {
        id: '$cmds-input-focus-inner-ring-color',
        value: '$cmds-g-form-focus-inner-ring-color',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-input-focus-outer-ring-color',
        value: '$cmds-g-form-focus-outer-ring-color',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-input-line-height',
        value: '1.5',
        category: categories.type,
        displayProperty: 'line-height',
    },
    {
        id: '$cmds-input-min-height',
        value: '$cmds-g-form-min-height',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-input-icon-position-left-spacing',
        value: '40',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-input-icon-position-right-spacing',
        value: '$cmds-g-space-large',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-input-icon-color',
        value: '$cmds-g-color-grey-700',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-input-icon-zindex-layer',
        value: '$cmds-g-layer-2',
        category: categories.layer,
        displayProperty: 'z-index',
    },
    {
        id: '$cmds-input-icon-position-offset',
        value: '$cmds-g-space-small',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-search-input-icon-button-padding',
        value: '7',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-search-input-icon-button-position-offset',
        value: '6',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-input-connect-right-font-size',
        value: '$cmds-g-form-font-size',
        category: categories.type,
        displayProperty: 'font-size',
    },
    {
        id: '$cmds-input-connect-right-focus-zindex-layer',
        value: '$cmds-g-layer-1',
        category: categories.layer,
        displayProperty: 'z-index',
    },
    {
        id: '$cmds-input-connect-right-spacing',
        value: '$cmds-g-form-connect-right-spacing',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-input-connect-right-spacing',
        value: '$cmds-g-form-connect-right-spacing',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-input-below-actions-text-color',
        value: '$cmds-g-color-text-secondary-medium',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-input-below-actions-font-size',
        value: '12',
        category: categories.size,
        displayProperty: 'font-size',
    },
    {
        id: '$cmds-input-below-actions-left-spacing',
        value: '20',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-input-below-actions-top-spacing',
        value: '4',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-input-counter-left-spacing',
        value: '20',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-search-input-hover-icon-button-background-color',
        value: '$cmds-g-color-grey-200',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-search-input-icon-button-transition',
        'value': 'background-color $cmds-g-transition-instant $cmds-g-transition-ease, box-shadow $cmds-g-transition-instant $cmds-g-transition-ease',
        category: categories.motion,
        displayProperty: 'transition',
    },
];

module.exports = variables;
