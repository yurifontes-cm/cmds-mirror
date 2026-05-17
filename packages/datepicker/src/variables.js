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
        id: '$cmds-datepicker-calendar-height',
        value: '368',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-datepicker-width',
        value: 'rem(328)',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-datepicker-icon-clear-size',
        value: '14',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-datepicker-calendar-background',
        value: '$cmds-g-color-white',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-datepicker-calendar-border-radius',
        value: '$cmds-g-border-radius-small',
        category: categories.border,
        displayProperty: 'border-radius',
    },
    {
        id: '$cmds-datepicker-calendar-shadow',
        value: '0 7px 10px 4px rgba(67, 77, 93, 0.2)',
        category: categories.shadow,
        displayProperty: 'box-shadow',
    },
    {
        id: '$cmds-datepicker-calendar-min-height',
        value: '276',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-datepicker-calendar-top-offset',
        value: '10',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-datepicker-calendar-inside-spacing',
        value: '20',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-datepicker-calendar-zindex-layer',
        value: '$cmds-g-layer-7',
        category: categories.layer,
        displayProperty: 'z-index',
    },
    {
        id: '$cmds-datepicker-weekday-color',
        value: '$cmds-g-color-grey',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-datepicker-weekday-font-weight',
        value: '400',
        category: categories.type,
        displayProperty: 'font-weight',
    },
    {
        id: '$cmds-datepicker-weekday-inside-spacing',
        value: '10',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-datepicker-day-button-size',
        value: '40',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-datepicker-day-button-hover-border-color',
        value: 'rgba($cmds-g-color-grey, 0.5)',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-datepicker-day-button-border-radius',
        value: '4',
        category: categories.border,
        displayProperty: 'border-radius',
    },
    {
        id: '$cmds-datepicker-day-button-current-background-color',
        value: 'rgba($cmds-g-color-blue-600, 0.5)',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-datepicker-day-button-color',
        value: '$cmds-g-color-black',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-datepicker-day-button-selected-background-color',
        value: 'rgba($cmds-g-color-blue-600, 0.25)',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-datepicker-theme-envelope-day-button-background-color',
        value: 'rgba($cmds-g-color-purple, 0.6)',
        category: categories.color,
        displayProperty: 'background',
    },
];

module.exports = variables;
