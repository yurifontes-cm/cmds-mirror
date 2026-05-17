const categories = {
    global: 'Global',
    local: 'Local',
};

const variables = [
    {
        description: 'Background colour', // What it is
        id: 'cmds-testcomponent-background-color', // used only for unique key
        value: '--cmds-interface-testcomponent-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
];

module.exports = variables;
