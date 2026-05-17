const categories = {
    global: 'Global',
    local: 'Local',
};

const variables = [
    {
        description: 'Calendar button border color', // What it is
        id: 'cmds-calendar-border-color', // used only for unique key
        value: '--cmds-g-color-border-primary', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'border', // for swatch
    },
    {
        description: 'Calendar button text', // What it is
        id: 'cmds-calendar-button-text-color', // used only for unique key
        value: '--cmds-g-color-text-primary', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'border', // for swatch
    },
    {
        description: 'Calendar selected date background', // What it is
        id: 'cmds-calendar-button-selected-date', // used only for unique key
        value: '--cmds-g-color-stateful-selected-active', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Calendar keyboard selected background', // What it is
        id: 'cmds-calendar-button-keyboard-selected', // used only for unique key
        value: '--cmds-g-color-stateful-selected', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
];

module.exports = variables;
