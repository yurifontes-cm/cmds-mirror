const categories = {
    global: 'Global',
    local: 'Local',
};

const variables = [
    {
        description: 'Focus inner ring colour', // What it is
        id: 'cmds-button-focus-inner-ring-color', // used only for unique key
        value: '--cmds-g-form-focus-inner-ring-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Focus outer ring colour', // What it is
        id: 'cmds-button-focus-outer-ring-color', // used only for unique key
        value: '--cmds-g-form-focus-outer-ring-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Primary button background colour', // What it is
        id: 'cmds-button-primary-background-color', // used only for unique key
        value: '--cmds-g-button-primary-background-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Primary button border colour', // What it is
        id: 'cmds-button-primary-border-color', // used only for unique key
        value: '--cmds-g-button-primary-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Primary button text colour', // What it is
        id: 'cmds-button-primary-text-color', // used only for unique key
        value: '--cmds-g-button-primary-text-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Primary button hover background colour', // What it is
        id: 'cmds-button-primary-hover-background-color', // used only for unique key
        value: '--cmds-g-button-primary-hover-background-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Primary button disabled background colour', // What it is
        id: 'cmds-button-primary-disabled-background-color', // used only for unique key
        value: '--cmds-g-button-primary-disabled-background-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Primary button disabled border colour', // What it is
        id: 'cmds-button-primary-disabled-border-color', // used only for unique key
        value: '--cmds-g-button-primary-disabled-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Primary button disabled text colour', // What it is
        id: 'cmds-button-primary-disabled-text-color', // used only for unique key
        value: '--cmds-g-button-primary-disabled-text-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Secondary button and FilterButton background colour', // What it is
        id: 'cmds-button-secondary-background-color', // used only for unique key
        value: '--cmds-g-button-secondary-background-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Secondary button and FilterButton border colour', // What it is
        id: 'cmds-button-secondary-border-color', // used only for unique key
        value: '--cmds-g-button-secondary-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Secondary button and FilterButton text colour', // What it is
        id: 'cmds-button-secondary-text-color', // used only for unique key
        value: '--cmds-g-button-secondary-text-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Secondary button and FilterButton hover background colour', // What it is
        id: 'cmds-button-secondary-hover-background-color', // used only for unique key
        value: '--cmds-g-button-secondary-hover-background-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Secondary button disabled background colour', // What it is
        id: 'cmds-button-secondary-disabled-background-color', // used only for unique key
        value: '--cmds-g-button-secondary-disabled-background-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Secondary button disabled border colour', // What it is
        id: 'cmds-button-secondary-disabled-border-color', // used only for unique key
        value: '--cmds-g-button-secondary-disabled-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Secondary button disabled text colour', // What it is
        id: 'cmds-button-secondary-disabled-text-color', // used only for unique key
        value: '--cmds-g-button-secondary-disabled-text-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Link button text colour', // What it is
        id: 'cmds-button-link-text-color', // used only for unique key
        value: '--cmds-g-color-link', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Link button hover text colour', // What it is
        id: 'cmds-button-link-hover-text-color', // used only for unique key
        value: '--cmds-g-button-link-hover-text-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Link secondary button text colour', // What it is
        id: 'cmds-button-link-secondary-text-color', // used only for unique key
        value: '--cmds-g-color-link-secondary', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Link secondary button hover text colour', // What it is
        id: 'cmds-button-link-secondary-hover-text-color', // used only for unique key
        value: '--cmds-g-button-link-secondary-hover-text-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Link destructive button text colour', // What it is
        id: 'cmds-button-link-destructive-text-color', // used only for unique key
        value: '--cmds-g-color-link-destructive', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Link destructive button hover text colour', // What it is
        id: 'cmds-button-link-destructive-hover-text-color', // used only for unique key
        value: '--cmds-g-button-link-destructive-hover-text-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Outline button background colour', // What it is
        id: 'cmds-button-outline-background-color', // used only for unique key
        value: '--cmds-g-button-outline-background-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Outline button border colour', // What it is
        id: 'cmds-button-outline-border-color', // used only for unique key
        value: '--cmds-g-button-outline-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Outline button text colour', // What it is
        id: 'cmds-button-outline-text-color', // used only for unique key
        value: '--cmds-g-button-outline-text-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Outline button hover border colour', // What it is
        id: 'cmds-button-outline-hover-border-color', // used only for unique key
        value: '--cmds-g-button-outline-hover-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Outline button focus border colour', // What it is
        id: 'cmds-button-outline-focus-border-color', // used only for unique key
        value: '--cmds-g-button-outline-focus-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Outline button disabled border colour', // What it is
        id: 'cmds-button-outline-disabled-border-color', // used only for unique key
        value: '--cmds-g-button-outline-disabled-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Text button background colour', // What it is
        id: 'cmds-button-text-background-color', // used only for unique key
        value: '--cmds-g-button-text-background-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Text button text colour', // What it is
        id: 'cmds-button-text-text-color', // used only for unique key
        value: '--cmds-g-button-text-text-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Text button hover background colour', // What it is
        id: 'cmds-button-text-hover-background-color', // used only for unique key
        value: '--cmds-g-button-text-hover-background-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Text button hover text colour', // What it is
        id: 'cmds-button-text-hover-text-color', // used only for unique key
        value: '--cmds-g-button-text-hover-text-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Text button focus background colour', // What it is
        id: 'cmds-button-text-focus-background-color', // used only for unique key
        value: '--cmds-g-button-text-focus-background-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Text button disabled background colour', // What it is
        id: 'cmds-button-text-disabled-background-color', // used only for unique key
        value: '--cmds-g-button-text-disabled-background-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Text button disabled text colour', // What it is
        id: 'cmds-button-text-disabled-text-color', // used only for unique key
        value: '--cmds-g-button-text-disabled-text-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Primary button box shadow', // What it is
        id: 'cmds-button-primary-box-shadow', // used only for unique key
        value: '--cmds-interface-button-flat-primary-box-shadow', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'box-shadow', // for swatch
    },
    {
        description: 'Primary button hover box shadow', // What it is
        id: 'cmds-button-primary-hover-box-shadow', // used only for unique key
        value: '--cmds-interface-button-flat-primary-hover-box-shadow', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'box-shadow', // for swatch
    },
    {
        description: 'Link secondary button focus outer ring colour', // What it is
        id: 'cmds-button-link-secondary-focus-outer-ring-color', // used only for unique key
        value: '--cmds-interface-button-link-secondary-focus-outer-ring-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Icon button none icon colour', // What it is
        id: 'cmds-icon-button-none-icon-color', // used only for unique key
        value: '--cmds-g-icon-button-none-icon-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Icon button none icon colour', // What it is
        id: 'cmds-icon-button-none-icon-color', // used only for unique key
        value: '--cmds-g-icon-button-none-icon-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Icon button none hover icon colour', // What it is
        id: 'cmds-icon-button-none-hover-icon-color', // used only for unique key
        value: '--cmds-g-icon-button-none-hover-icon-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Icon button none hover icon colour', // What it is
        id: 'cmds-icon-button-none-hover-icon-color', // used only for unique key
        value: '--cmds-g-icon-button-none-hover-icon-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Icon button simple icon colour', // What it is
        id: 'cmds-icon-button-simple-icon-color', // used only for unique key
        value: '--cmds-g-icon-button-simple-icon-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Icon button simple hover icon colour', // What it is
        id: 'cmds-icon-button-simple-hover-icon-color', // used only for unique key
        value: '--cmds-g-icon-button-simple-hover-icon-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Icon button simple hover background colour', // What it is
        id: 'cmds-icon-button-simple-hover-background-color', // used only for unique key
        value: '--cmds-g-icon-button-simple-hover-background-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Icon button simple focus icon colour', // What it is
        id: 'cmds-icon-button-simple-focus-icon-color', // used only for unique key
        value: '--cmds-g-icon-button-simple-focus-icon-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Icon button simple focus background colour', // What it is
        id: 'cmds-icon-button-simple-focus-background-color', // used only for unique key
        value: '--cmds-g-icon-button-simple-focus-background-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Filter button active text colour', // What it is
        id: 'cmds-filter-button-active-text-color', // used only for unique key
        value: '--cmds-interface-filter-button-active-text-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Filter button active background colour', // What it is
        id: 'cmds-filter-button-active-background-color', // used only for unique key
        value: '--cmds-interface-filter-button-active-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
];

module.exports = variables;
