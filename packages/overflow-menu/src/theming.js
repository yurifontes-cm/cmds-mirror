const categories = {
	global: 'Global',
    local: 'Local',
}

const variables = [
    {
        description: 'Trigger and menu item text colour', // What it is
        id: 'cmds-overflow-menu-text-color', // used only for unique key
        value: '--cmds-g-color-text-primary', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background',// for swatch
    },
    {
        description: 'Trigger hover and focus border colour', // What it is
        id: 'cmds-overflow-menu-trigger-border-color', // used only for unique key
        value: '--cmds-g-color-border-primary', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background',// for swatch
    },
    {
        description: 'Trigger focus inner ring colour', // What it is
        id: 'cmds-overflow-menu-trigger-focus-inner-ring-color', // used only for unique key
        value: '--cmds-g-form-focus-inner-ring-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Trigger focus outer ring colour', // What it is
        id: 'cmds-overflow-menu-trigger-focus-outer-ring-color', // used only for unique key
        value: '--cmds-g-form-focus-outer-ring-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Trigger active background colour', // What it is
        id: 'cmds-overflow-menu-trigger-active-background-color', // used only for unique key
        value: '--cmds-interface-overflow-menu-active-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Menu item hover background colour', // What it is
        id: 'cmds-overflow-menu-item-hover-background-color', // used only for unique key
        value: '--cmds-interface-overflow-menu-item-hover-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
];

module.exports = variables;