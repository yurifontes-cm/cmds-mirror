const categories = {
    global: 'Global',
    local: 'Local',
};

const variables = [
    {
        description: 'Row item background colour', // What it is
        id: 'cmds-skeleton-loader-row-item-background-color', // used only for unique key
        value: '--cmds-interface-skeleton-loader-row-item-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Row item primary gradient colour', // What it is
        id: 'cmds-skeleton-loader-row-item-gradient-color-1', // used only for unique key
        value: '--cmds-interface-skeleton-loader-row-item-gradient-color-1', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Row item secondary gradient colour', // What it is
        id: 'cmds-skeleton-loader-row-item-gradient-color-2', // used only for unique key
        value: '--cmds-interface-skeleton-loader-row-item-gradient-color-2', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
];

module.exports = variables;
