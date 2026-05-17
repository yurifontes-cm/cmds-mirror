const categories = {
    global: 'Global',
    local: 'Local',
};

const variables = [
    {
        description: 'Table header text colour', // What it is
        id: 'cmds-th-text-color', // used only for unique key
        value: '--cmds-g-color-text-primary', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Table cell text colour', // What it is
        id: 'cmds-td-text-color', // used only for unique key
        value: '--cmds-g-color-text-primary', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Table cell hover link colour', // What it is
        id: 'cmds-td-hover-link-color', // used only for unique key
        value: '--cmds-g-color-link', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Table cell bottom border colour', // What it is
        id: 'cmds-td-border-color', // used only for unique key
        value: '--cmds-g-color-border-primary-light', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Sticky table header background colour', // What it is
        id: 'cmds-table-sticky-background-color', // used only for unique key
        value: '--cmds-g-color-background-primary', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Sticky table header bottom border colour', // What it is
        id: 'cmds-table-sticky-border-color', // used only for unique key
        value: '--cmds-g-color-border-primary-light', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Selectable table checkbox background', // What it is
        id: 'cmds-table-selectable-checkbox-background', // used only for unique key
        value: '--cmds-g-form-control-background-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Selectable table checkbox border colour', // What it is
        id: 'cmds-table-selectable-checkbox-border-color', // used only for unique key
        value: '--cmds-g-form-control-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Selectable table checkbox hover border colour', // What it is
        id: 'cmds-table-selectable-checkbox-hover-border-color', // used only for unique key
        value: '--cmds-g-form-control-hover-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Selectable table checkbox hover shadow colour', // What it is
        id: 'cmds-table-selectable-checkbox-hover-shadow-color', // used only for unique key
        value: '--cmds-g-form-control-hover-shadow-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Selectable table checkbox checked background and border colour', // What it is
        id: 'cmds-table-selectable-checkbox-checked-color', // used only for unique key
        value: '--cmds-g-form-control-checked-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Selectable table checkbox tick colour', // What it is
        id: 'cmds-table-selectable-checkbox-tick-color', // used only for unique key
        value: '--cmds-g-form-control-tick-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Selectable checkbox and favourite star focus inner ring colour', // What it is
        id: 'cmds-table-selectable-favourite-checkbox-focus-inner-ring-color', // used only for unique key
        value: '--cmds-g-form-focus-inner-ring-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Selectable checkbox and favourite star focus outer ring colour', // What it is
        id: 'cmds-table-selectable-favourite-checkbox-focus-outer-ring-color', // used only for unique key
        value: '--cmds-g-color-focus', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Table row selected background colour', // What it is
        id: 'cmds-tr-selected-background-color', // used only for unique key
        value: '--cmds-interface-tr-selected-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Table row highlighted background colour', // What it is
        id: 'cmds-tr-highlighted-background-color', // used only for unique key
        value: '--cmds-interface-tr-highlighted-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Table row active background colour', // What it is
        id: 'cmds-tr-active-background-color', // used only for unique key
        value: '--cmds-interface-tr-active-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Favourite star icon colour', // What it is
        id: 'cmds-favourite-color', // used only for unique key
        value: '--cmds-interface-tr-favourite-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Favourite star icon hover colour', // What it is
        id: 'cmds-favourite-hover-color', // used only for unique key
        value: '--cmds-interface-tr-favourite-hover-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Favourite star icon checked colour', // What it is
        id: 'cmds-favourite-checked-color', // used only for unique key
        value: '--cmds-interface-tr-favourite-checked-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
];

module.exports = variables;
