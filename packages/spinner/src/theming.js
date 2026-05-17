const categories = {
    global: 'Global',
    local: 'Local',
};

const variables = [
    {
        description: 'Spinner color', // What it is
        id: 'cmds-spinner-color', // used only for unique key
        value: '--cmds-interface-spinner-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
];

module.exports = variables;
