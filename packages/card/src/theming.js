const categories = {
    global: 'Global',
    local: 'Local',
};

const variables = [
    {
        description: 'Text colour', // What it is
        id: 'cmds-card-text-color', // used only for unique key
        value: '--cmds-interface-card-text-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Background colour', // What it is
        id: 'cmds-card-background-color', // used only for unique key
        value: '--cmds-interface-card-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Border colour', // What it is
        id: 'cmds-card-border-color', // used only for unique key
        value: '--cmds-interface-card-border-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Box shadow', // What it is
        id: 'cmds-card-box-shadow', // used only for unique key
        value: '--cmds-interface-card-box-shadow', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'box-shadow', // for swatch
    },
    {
        description: 'Thumbnail text colour', // What it is
        id: 'cmds-card-thumbnail-text-color', // used only for unique key
        value: '--cmds-interface-card-thumbnail-text-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Thumbnail background colour', // What it is
        id: 'cmds-card-thumbnail-background-color', // used only for unique key
        value: '--cmds-interface-card-thumbnail-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Active border colour', // What it is
        id: 'cmds-card-active-border-color', // used only for unique key
        value: '--cmds-interface-card-active-border-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Selected border colour', // What it is
        id: 'cmds-card-selected-border-color', // used only for unique key
        value: '--cmds-interface-card-selected-border-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Selected box shadow', // What it is
        id: 'cmds-card-selected-box-shadow', // used only for unique key
        value: '--cmds-interface-card-selected-box-shadow', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'box-shadow', // for swatch
    },
    {
        description: 'Title link hover colour', // What it is
        id: 'cmds-card-title-link-hover-color', // used only for unique key
        value: '--cmds-interface-card-title-link-hover-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Title link focus colour', // What it is
        id: 'cmds-card-title-link-focus-color', // used only for unique key
        value: '--cmds-interface-card-title-link-focus-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Highlighted background colour', // What it is
        id: 'cmds-card-highlighted-background-color', // used only for unique key
        value: '--cmds-interface-card-highlighted-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Favourite colour', // What it is
        id: 'cmds-card-favourite-color', // used only for unique key
        value: '--cmds-interface-card-favourite-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Favourite hover colour', // What it is
        id: 'cmds-card-favourite-hover-color', // used only for unique key
        value: '--cmds-interface-card-favourite-hover-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Favourite checked colour', // What it is
        id: 'cmds-card-favourite-checked-color', // used only for unique key
        value: '--cmds-interface-card-favourite-checked-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Checkbox border colour', // What it is
        id: 'cmds-card-checkbox-border-color', // used only for unique key
        value: '--cmds-g-form-control-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Checkbox hover border colour', // What it is
        id: 'cmds-card-checkbox-hover-border-color', // used only for unique key
        value: '--cmds-g-form-control-hover-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Checkbox hover shadow colour', // What it is
        id: 'cmds-card-checkbox-hover-shadow-color', // used only for unique key
        value: '--cmds-g-form-control-hover-shadow-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Checkbox focus border colour', // What it is
        id: 'cmds-card-checkbox-focus-border-color', // used only for unique key
        value: '--cmds-g-color-focus', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Checkbox checked background and border colour', // What it is
        id: 'cmds-card-checkbox-checked-color', // used only for unique key
        value: '--cmds-g-form-control-checked-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Checkbox focus inner ring colour', // What it is
        id: 'cmds-card-checkbox-focus-inner-ring-color', // used only for unique key
        value: '--cmds-g-form-focus-inner-ring-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Checkbox focus outer ring colour', // What it is
        id: 'cmds-card-checkbox-focus-outer-ring-color', // used only for unique key
        value: '--cmds-g-color-focus', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Checkbox tick colour', // What it is
        id: 'cmds-card-checkbox-tick-color', // used only for unique key
        value: '--cmds-g-form-control-tick-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
];

module.exports = variables;
