const categories = {
    global: 'global',
    local: 'local',
};

const variables = [
    {
        description: 'Background', // What it is
        id: 'cmds-select-background', // used only for unique key
        value: '--cmds-g-form-background-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Text colour', // What it is
        id: 'cmds-select-text-color', // used only for unique key
        value: '--cmds-g-form-text-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background',// for swatch
    },
    {
        description: 'Form hint text colour', // What it is
        id: 'cmds-select-form-hint-text-color', // used only for unique key
        value: '--cmds-g-form-hint-text-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background',// for swatch
    },
    {
        description: 'Border colour', // What it is
        id: 'cmds-select-border-color', // used only for unique key
        value: '--cmds-g-form-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Hover border colour', // What it is
        id: 'cmds-select-hover-border-color', // used only for unique key
        value: '--cmds-g-form-hover-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Hover shadow colour', // What it is
        id: 'cmds-select-hover-shadow-color', // used only for unique key
        value: '--cmds-g-form-hover-shadow-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Focus border colour', // What it is
        id: 'cmds-select-focus-border-color', // used only for unique key
        value: '--cmds-g-form-focus-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Focus outer ring colour', // What it is
        id: 'cmds-select-focus-inner-ring-color', // used only for unique key
        value: '--cmds-g-form-focus-inner-ring-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Focus outer ring colour', // What it is
        id: 'cmds-select-focus-outer-ring-color', // used only for unique key
        value: '--cmds-g-form-focus-outer-ring-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Invalid border colour', // What it is
        id: 'cmds-select-invalid-border-color', // used only for unique key
        value: '--cmds-g-form-invalid-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Invalid hover border colour', // What it is
        id: 'cmds-select-invalid-hover-border-color', // used only for unique key
        value: '--cmds-g-form-invalid-hover-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
];

module.exports = variables;
