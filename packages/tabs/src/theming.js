const categories = {
    global: 'Global',
    local: 'Local',
}

const variables = [
    {
        description: 'Text colour', // What it is
        id: 'cmds-tabs-text-color', // used only for unique key
        value: '--cmds-g-color-text-primary', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Default appearance border colour', // What it is
        id: 'cmds-tabs-default-border-color', // used only for unique key
        value: '--cmds-g-color-border-primary-dark', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Tab hover background colour', // What it is
        id: 'cmds-tabs-hover-background-color', // used only for unique key
        value: '--cmds-g-color-bg-light', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Focus border colour', // What it is
        id: 'cmds-tabs-focus-border-color', // used only for unique key
        value: '--cmds-g-color-focus', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Selected tab background colour', // What it is
        id: 'cmds-tabs-selected-background-color', // used only for unique key
        value: '--cmds-g-color-stateful-selected', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
];

module.exports = variables;