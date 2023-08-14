const categories = {
	global: 'Global',
    local: 'Local',
}

const variables = [
        {
            description: 'Base background colour', // What it is
            id: 'cmds-progress-background-color-base', // used only for unique key
            value: '--cmds-interface-progress-background-color-base', // the actual value to map to
            category: categories.local, // for categorization
            displayProperty: 'background',// for swatch
        },
        {
            description: 'Primary colour', // What it is
            id: 'cmds-progress-background-color-primary', // used only for unique key
            value: '--cmds-interface-progress-background-color-primary', // the actual value to map to
            category: categories.local, // for categorization
            displayProperty: 'background',// for swatch
        },
        {
            description: 'Secondary colour', // What it is
            id: 'cmds-progress-background-color-secondary', // used only for unique key
            value: '--cmds-interface-progress-background-color-secondary', // the actual value to map to
            category: categories.local, // for categorization
            displayProperty: 'background',// for swatch
        },
        {
            description: 'Heading text colour', // What it is
            id: 'cmds-progress-heading-text-color', // used only for unique key
            value: '--cmds-interface-progress-heading-text-color', // the actual value to map to
            category: categories.local, // for categorization
            displayProperty: 'background',// for swatch
        },
        {
            description: 'Description text colour', // What it is
            id: 'cmds-progress-description-text-color', // used only for unique key
            value: '--cmds-interface-progress-description-text-color', // the actual value to map to
            category: categories.local, // for categorization
            displayProperty: 'background',// for swatch
        },
    ];

module.exports = variables;