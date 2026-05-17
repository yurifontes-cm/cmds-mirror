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
        id: '$cmds-calendar-background',
        value: '$cmds-g-color-background-primary',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-calendar-border-radius',
        value: '$cmds-g-border-radius-large',
        category: categories.border,
        displayProperty: 'border-radius',
    },
    {
        id: '$cmds-calendar-visible-width',
        value: '336',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-calendar-day-button-size',
        value: '40',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-calendar-day-button-hover-border-color',
        value: '$cmds-g-color-border-primary',
        category: categories.background,
        displayProperty: 'background',
    },
    {
        id: '$cmds-calendar-day-button-focus-shadow',
        value: 'inset 0 0 0 0 rgba(0, 0, 0, 0), 0 0 0 2px #fff, 0 0 0 4px $cmds-g-color-blue-400',
        category: categories.shadow,
    },
    {
        id: '$cmds-calendar-day-button-border-radius',
        value: '4',
        category: categories.border,
        displayProperty: 'border-radius',
    },
    {
        id: '$cmds-calendar-day-button-current-background-color',
        value: '$cmds-g-color-stateful-selected-active',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-calendar-day-button-color',
        value: '$cmds-g-color-text-primary',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-calendar-day-button-selected-background-color',
        value: '$cmds-g-color-stateful-selected',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-calendar-navigation-button-spacing-above',
        value: '16',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-calendar-navigation-button-padding',
        value: '8',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-calendar-inner-spacing',
        value: '20',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-calendar-grid-spacing-above',
        value: '10',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-calendar-weekday-color',
        value: '$cmds-g-color-text-primary',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-calendar-weekday-font-weight',
        value: '400',
        category: categories.type,
        displayProperty: 'font-weight',
    },
    {
        id: '$cmds-calendar-weekday-inside-spacing',
        value: '10',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-calendar-navigation-button-spacing-from-edge',
        value: '28',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-calendar-navigation-button-layer',
        value: '2',
        category: categories.layer,
        displayProperty: 'z-index',
    },
];

module.exports = variables;
