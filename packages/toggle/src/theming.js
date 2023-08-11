const categories = {
    global: 'Global',
    local: 'Local',
}

const variables = [
    {
        description: 'Toggle label colour', // What it is
        id: 'cmds-toggle-label-color', // used only for unique key
        value: '--cmds-interface-toggle-label-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Toggle track background colour', // What it is
        id: 'cmds-toggle-track-background-color', // used only for unique key
        value: '--cmds-interface-toggle-track-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Toggle thumb background colour', // What it is
        id: 'cmds-toggle-thumb-background-color', // used only for unique key
        value: '--cmds-interface-toggle-thumb-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Toggle hover track background colour', // What it is
        id: 'cmds-toggle-hover-track-background-color', // used only for unique key
        value: '--cmds-interface-toggle-hover-track-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Toggle focus track background colour', // What it is
        id: 'cmds-toggle-focus-track-background-color', // used only for unique key
        value: '--cmds-interface-toggle-focus-track-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Toggle checked track background colour', // What it is
        id: 'cmds-toggle-checked-track-background-color', // used only for unique key
        value: '--cmds-interface-toggle-checked-track-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Toggle checked hover track background colour', // What it is
        id: 'cmds-toggle-checked-hover-track-background-color', // used only for unique key
        value: '--cmds-interface-toggle-checked-hover-track-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Toggle checked focus track background colour', // What it is
        id: 'cmds-toggle-checked-focus-track-background-color', // used only for unique key
        value: '--cmds-interface-toggle-checked-focus-track-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Toggle checked focus thumb background colour', // What it is
        id: 'cmds-toggle-checked-focus-thumb-background-color', // used only for unique key
        value: '--cmds-interface-toggle-checked-focus-thumb-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
];

module.exports = variables;