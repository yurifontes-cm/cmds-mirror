const categories = {
    global: 'Global',
    local: 'Local',
};

const variables = [
    {
        description: 'Label text colour', // What it is
        id: 'cmds-radio-label-text-color', // used only for unique key
        value: '--cmds-g-color-text-primary', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Background', // What it is
        id: 'cmds-radio-background', // used only for unique key
        value: '--cmds-g-form-control-background-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Border colour', // What it is
        id: 'cmds-radio-border-color', // used only for unique key
        value: '--cmds-g-form-control-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Hover border colour', // What it is
        id: 'cmds-radio-hover-border-color', // used only for unique key
        value: '--cmds-g-form-control-hover-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Hover shadow colour', // What it is
        id: 'cmds-radio-hover-shadow-color', // used only for unique key
        value: '--cmds-g-form-control-hover-shadow-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Focus border colour', // What it is
        id: 'cmds-radio-focus-border-color', // used only for unique key
        value: '--cmds-g-color-focus', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Checked background and border colour', // What it is
        id: 'cmds-radio-checked-color', // used only for unique key
        value: '--cmds-g-form-control-checked-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Focus inner ring colour', // What it is
        id: 'cmds-radio-focus-inner-ring-color', // used only for unique key
        value: '--cmds-g-form-focus-inner-ring-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Focus outer ring colour', // What it is
        id: 'cmds-radio-focus-outer-ring-color', // used only for unique key
        value: '--cmds-g-form-focus-outer-ring-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Dot colour', // What it is
        id: 'cmds-radio-tick-color', // used only for unique key
        value: '--cmds-g-form-control-tick-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
];

module.exports = variables;
