const categories = {
    global: 'Global',
    local: 'Local',
};

/**
 * Example:
 * {
        description: 'Text color', // What it is
        id: 'cmds-toast-text-color', // used only for unique key
        value: '--cmds-g-color-text-primary', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background',// for swatch
    },
 */

const variables = [
    {
        description: 'Text color', // What it is
        id: 'cmds-box-text-color', // used only for unique key
        value: '--cmds-g-color-text-primary', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Border color',
        id: 'cmds-box-border-color',
        value: '--cmds-g-color-border-primary', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Background',
        id: 'cmds-box-background',
        value: '--cmds-g-color-background-panel', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Background tinted',
        id: 'cmds-box-background-tinted',
        value: '--cmds-g-color-background-panel-tinted', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    // todo: add panel background
];

module.exports = variables;
