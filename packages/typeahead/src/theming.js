const categories = {
	global: 'Global',
    local: 'Local',
}

/**
 * Example:
 * {
        description: 'Text color', // What it is
        id: 'cmds-toast-text-color', // used only for unique key
        value: '--cmds-g-color-text-primary', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background',// for swatch
    },
 */

const variables = [
    {
        description: 'Group heading text color', // What it is
        id: 'cmds-interface-typeahead-group-heading-text-color', // used only for unique key
        value: '--cmds-interface-typeahead-group-heading-text-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background',// for swatch
    },
    {
        description: 'Separator color', // What it is
        id: 'cmds-interface-typeahead-separator-color', // used only for unique key
        value: '--cmds-interface-typeahead-separator-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background',// for swatch
    },
    {
        description: 'Indicator color', // What it is
        id: 'cmds-interface-typeahead-indicator-color', // used only for unique key
        value: '--cmds-interface-typeahead-indicator-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background',// for swatch
    },
    {
        description: 'Indicator active color', // What it is
        id: 'cmds-interface-typeahead-indicator-active-color', // used only for unique key
        value: '--cmds-interface-typeahead-indicator-active-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background',// for swatch
    },

    {
        description: 'Indicator hover color', // What it is
        id: 'cmds-interface-typeahead-indicator-hover-color', // used only for unique key
        value: '--cmds-interface-typeahead-indicator-hover-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background',// for swatch
    },

    {
        description: 'Menu border color', // What it is
        id: 'cmds-interface-typeahead-menu-border-color', // used only for unique key
        value: '--cmds-interface-typeahead-menu-border-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background',// for swatch
    },

    {
        description: 'Menu background color', // What it is
        id: 'cmds-interface-typeahead-menu-background-color', // used only for unique key
        value: '--cmds-interface-typeahead-menu-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background',// for swatch
    },

    {
        description: 'Multi-value background color', // What it is
        id: 'cmds-interface-typeahead-multi-value-background-color', // used only for unique key
        value: '--cmds-interface-typeahead-multi-value-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background',// for swatch
    },

    {
        description: 'Multi-value text color', // What it is
        id: 'cmds-interface-typeahead-multi-value-text-color', // used only for unique key
        value: '--cmds-interface-typeahead-multi-value-text-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background',// for swatch
    },

    {
        description: 'Option text color', // What it is
        id: 'cmds-interface-typeahead-option-text-color', // used only for unique key
        value: '--cmds-interface-typeahead-option-text-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background',// for swatch
    },

    {
        description: 'Option hover background color', // What it is
        id: 'cmds-interface-typeahead-option-hover-background-color', // used only for unique key
        value: '--cmds-interface-typeahead-option-hover-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background',// for swatch
    },

    {
        description: 'Option hover text color', // What it is
        id: 'cmds-interface-typeahead-option-hover-text-color', // used only for unique key
        value: '--cmds-interface-typeahead-option-hover-text-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background',// for swatch
    },

    {
        description: 'Option selected background color', // What it is
        id: 'cmds-interface-typeahead-option-selected-background-color', // used only for unique key
        value: '--cmds-interface-typeahead-option-selected-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background',// for swatch
    },

    {
        description: 'Option selected text color', // What it is
        id: 'cmds-interface-typeahead-option-selected-text-color', // used only for unique key
        value: '--cmds-interface-typeahead-option-selected-text-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
];

module.exports = variables;