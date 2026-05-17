const categories = {
    global: 'Global',
    local: 'Local',
};

const variables = [
    {
        description: 'Divider colour', // What it is
        id: 'cmds-divider-color', // used only for unique key
        value: '--cmds-interface-divider-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
];

module.exports = variables;
