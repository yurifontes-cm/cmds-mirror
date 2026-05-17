const categories = {
    global: 'global',
    local: 'local',
};

const variables = [
    {
        description: 'Background', // What it is
        id: 'cmds-textarea-background', // used only for unique key
        value: '--cmds-g-form-background-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Text color', // What it is
        id: 'cmds-textarea-text-color', // used only for unique key
        value: '--cmds-g-form-text-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Form hint text color', // What it is
        id: 'cmds-textarea-form-hint-text-color', // used only for unique key
        value: '--cmds-g-form-hint-text-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Border color', // What it is
        id: 'cmds-textarea-border-color', // used only for unique key
        value: '--cmds-g-form-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Hover border color', // What it is
        id: 'cmds-textarea-hover-border-color', // used only for unique key
        value: '--cmds-g-form-hover-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Hover shadow color', // What it is
        id: 'cmds-textarea-hover-shadow-color', // used only for unique key
        value: '--cmds-g-form-hover-shadow-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Focus border color', // What it is
        id: 'cmds-textarea-focus-border-color', // used only for unique key
        value: '--cmds-g-form-focus-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Focus inner ring color', // What it is
        id: 'cmds-textarea-focus-inner-ring-color', // used only for unique key
        value: '--cmds-g-form-focus-inner-ring-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Focus outer ring color', // What it is
        id: 'cmds-textarea-focus-outer-ring-color', // used only for unique key
        value: '--cmds-g-form-focus-outer-ring-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Invalid border color', // What it is
        id: 'cmds-textarea-invalid-border-color', // used only for unique key
        value: '--cmds-g-form-invalid-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Invalid hover border color', // What it is
        id: 'cmds-textarea-invalid-hover-border-color', // used only for unique key
        value: '--cmds-g-form-invalid-hover-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
];

module.exports = variables;
