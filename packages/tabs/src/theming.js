const categories = {
    global: 'Global',
    local: 'Local',
}

const variables = [
    {
        description: 'Text colour', // What it is
        id: 'cmds-tabs-text-color', // used only for unique key
        value: '--cmds-g-color-text-primary', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Default appearance border colour', // What it is
        id: 'cmds-tabs-default-border-color', // used only for unique key
        value: '--cmds-g-color-border-primary-dark', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Tab hover background colour', // What it is
        id: 'cmds-tabs-hover-background-color', // used only for unique key
        value: '--cmds-g-color-bg-light', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Focus border colour', // What it is
        id: 'cmds-tabs-focus-border-color', // used only for unique key
        value: '--cmds-g-color-focus', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Selected tab background colour', // What it is
        id: 'cmds-tabs-selected-background-color', // used only for unique key
        value: '--cmds-g-color-stateful-selected', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'TabFilters background colour', // What it is
        id: 'cmds-tab-filter-select-background', // used only for unique key
        value: '--cmds-g-form-background-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'TabFilters select text colour', // What it is
        id: 'cmds-tab-filter-select-text-color', // used only for unique key
        value: '--cmds-g-form-text-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background',// for swatch
    },
    {
        description: 'TabFilters select border colour', // What it is
        id: 'cmds-tab-filter-select-border-color', // used only for unique key
        value: '--cmds-g-form-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'TabFilters select hover border colour', // What it is
        id: 'cmds-tab-filter-select-hover-border-color', // used only for unique key
        value: '--cmds-g-form-hover-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'TabFilters select hover shadow colour', // What it is
        id: 'cmds-tab-filter-select-hover-shadow-color', // used only for unique key
        value: '--cmds-g-form-hover-shadow-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'TabFilters select focus border colour', // What it is
        id: 'cmds-tab-filter-select-focus-border-color', // used only for unique key
        value: '--cmds-g-form-focus-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'TabFilters select focus inner ring colour', // What it is
        id: 'cmds-tab-filter-select-focus-inner-ring-color', // used only for unique key
        value: '--cmds-g-form-focus-inner-ring-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'TabFilters select focus outer ring colour', // What it is
        id: 'cmds-tab-filter-select-focus-outer-ring-color', // used only for unique key
        value: '--cmds-g-form-focus-outer-ring-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
];

module.exports = variables;