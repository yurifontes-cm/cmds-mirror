const categories = {
    global: 'Global',
    local: 'Local',
};

const variables = [
    {
        description: 'Background colour', // What it is
        id: 'cmds-avatar-background-color', // used only for unique key
        value: '--cmds-interface-avatar-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Text colour', // What it is
        id: 'cmds-avatar-text-color', // used only for unique key
        value: '--cmds-interface-avatar-text-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
];

module.exports = variables;
