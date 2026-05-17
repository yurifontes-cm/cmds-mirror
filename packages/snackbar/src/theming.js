const categories = {
    global: 'Global',
    local: 'Local',
};

const variables = [
    {
        description: 'Background colour', // What it is
        id: 'cmds-snackbar-background-color', // used only for unique key
        value: '--cmds-interface-snackbar-background-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Border colour', // What it is
        id: 'cmds-snackbar-border-color', // used only for unique key
        value: '--cmds-interface-snackbar-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Text colour', // What it is
        id: 'cmds-snackbar-text-color', // used only for unique key
        value: '--cmds-interface-snackbar-text-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Button text colour', // What it is
        id: 'cmds-snackbar-button-text-color', // used only for unique key
        value: '--cmds-interface-snackbar-button-text-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
];

module.exports = variables;
