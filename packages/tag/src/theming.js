const categories = {
    global: 'Global',
    local: 'Local',
};

const variables = [
    {
        description: 'Text colour', // What it is
        id: 'cmds-tag-text-color', // used only for unique key
        value: '--cmds-interface-tag-text-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Background colour', // What it is
        id: 'cmds-tag-background-color', // used only for unique key
        value: '--cmds-interface-tag-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Hover background colour', // What it is
        id: 'cmds-tag-hover-background-color', // used only for unique key
        value: '--cmds-interface-tag-hover-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Focus background colour', // What it is
        id: 'cmds-tag-focus-background-color', // used only for unique key
        value: '--cmds-interface-tag-focus-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Hover text colour', // What it is
        id: 'cmds-tag-hover-text-color', // used only for unique key
        value: '--cmds-interface-tag-hover-text-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Remove button hover text colour', // What it is
        id: 'cmds-tag-remove-button-hover-text-color', // used only for unique key
        value: '--cmds-interface-tag-remove-button-hover-text-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Add button background colour', // What it is
        id: 'cmds-tag-add-button-background-color', // used only for unique key
        value: '--cmds-interface-tag-add-button-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Add button text colour', // What it is
        id: 'cmds-tag-add-button-text-color', // used only for unique key
        value: '--cmds-interface-tag-add-button-text-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Add button hover background colour', // What it is
        id: 'cmds-tag-add-button-hover-background-color', // used only for unique key
        value: '--cmds-interface-tag-add-button-hover-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Add button hover text colour', // What it is
        id: 'cmds-tag-add-button-hover-text-color', // used only for unique key
        value: '--cmds-interface-tag-add-button-hover-text-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
];

module.exports = variables;
