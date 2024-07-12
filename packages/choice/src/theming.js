const categories = {
	global: 'Global',
    local: 'Local',
}

const variables = [
    {
        description: 'Background', // What it is
        id: 'cmds-choice-background', // used only for unique key
        value: '--cmds-g-form-background-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Text colour', // What it is
        id: 'cmds-choice-text-color', // used only for unique key
        value: '--cmds-g-form-text-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background',// for swatch
    },
    {
        description: 'Border colour', // What it is
        id: 'cmds-choice-border-color', // used only for unique key
        value: '--cmds-g-form-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Hover border colour', // What it is
        id: 'cmds-choice-hover-border-color', // used only for unique key
        value: '--cmds-g-form-hover-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Hover shadow colour', // What it is
        id: 'cmds-choice-hover-shadow-color', // used only for unique key
        value: '--cmds-g-form-hover-shadow-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Focus inner ring colour', // What it is
        id: 'cmds-choice-focus-inner-ring-color', // used only for unique key
        value: '--cmds-g-form-focus-inner-ring-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Focus outer ring colour', // What it is
        id: 'cmds-choice-focus-outer-ring-color', // used only for unique key
        value: '--cmds-g-form-focus-outer-ring-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Heading text colour', // What it is
        id: 'cmds-choice-heading-color', // used only for unique key
        value: '--cmds-interface-choice-heading-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background',// for swatch
    },
    {
        description: 'Description text colour', // What it is
        id: 'cmds-choice-description-color', // used only for unique key
        value: '--cmds-interface-choice-description-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background',// for swatch
    },
    {
        description: 'Icon colour', // What it is
        id: 'cmds-choice-icon-color', // used only for unique key
        value: '--cmds-interface-choice-icon-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background',// for swatch
    },
    {
        description: 'Checked icon and border colour', // What it is
        id: 'cmds-choice-checked-color', // used only for unique key
        value: '--cmds-interface-choice-checked-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background',// for swatch
    },
];

module.exports = variables;