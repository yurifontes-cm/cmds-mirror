const categories = {
    global: 'Global',
    local: 'Local',
};

const variables = [
    {
        description: 'Background', // What it is
        id: 'cmds-typeahead-background', // used only for unique key
        value: '--cmds-g-form-field-background-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Text colour', // What it is
        id: 'cmds-typeahead-text-color', // used only for unique key
        value: '--cmds-g-form-field-text-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Border colour', // What it is
        id: 'cmds-typeahead-border-color', // used only for unique key
        value: '--cmds-g-form-field-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Hover border colour', // What it is
        id: 'cmds-typeahead-hover-border-color', // used only for unique key
        value: '--cmds-g-form-field-hover-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Hover shadow colour', // What it is
        id: 'cmds-typeahead-hover-shadow-color', // used only for unique key
        value: '--cmds-g-form-field-hover-shadow-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Focus border colour', // What it is
        id: 'cmds-typeahead-focus-border-color', // used only for unique key
        value: '--cmds-g-form-field-focus-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Focus inner ring colour', // What it is
        id: 'cmds-typeahead-focus-inner-ring-color', // used only for unique key
        value: '--cmds-g-form-focus-inner-ring-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Focus outer ring colour', // What it is
        id: 'cmds-typeahead-focus-outer-ring-color', // used only for unique key
        value: '--cmds-g-form-focus-outer-ring-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Invalid border colour', // What it is
        id: 'cmds-typeahead-invalid-border-color', // used only for unique key
        value: '--cmds-g-form-field-invalid-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Invalid hover border colour', // What it is
        id: 'cmds-typeahead-invalid-hover-border-color', // used only for unique key
        value: '--cmds-g-form-field-invalid-hover-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Group heading text colour',
        id: 'cmds-typeahead-group-heading-text-color',
        value: '--cmds-interface-typeahead-group-heading-text-color',
        category: categories.local,
        displayProperty: 'background',
    },
    {
        description: 'Separator colour',
        id: 'cmds-typeahead-separator-color',
        value: '--cmds-interface-typeahead-separator-color',
        category: categories.local,
        displayProperty: 'background',
    },
    {
        description: 'Indicator icon colour',
        id: 'cmds-typeahead-indicator-color',
        value: '--cmds-interface-typeahead-indicator-color',
        category: categories.local,
        displayProperty: 'background',
    },
    {
        description: 'Indicator icon hover colour',
        id: 'cmds-typeahead-indicator-hover-color',
        value: '--cmds-interface-typeahead-indicator-hover-color',
        category: categories.local,
        displayProperty: 'background',
    },
    {
        description: 'Indicator icon active colour',
        id: 'cmds-typeahead-indicator-active-color',
        value: '--cmds-interface-typeahead-indicator-active-color',
        category: categories.local,
        displayProperty: 'background',
    },
    {
        description: 'Multi value background colour',
        id: 'cmds-typeahead-multi-value-background-color',
        value: '--cmds-interface-typeahead-multi-value-background-color',
        category: categories.local,
        displayProperty: 'background',
    },
    {
        description: 'Multi value text colour',
        id: 'cmds-typeahead-multi-value-text-color',
        value: '--cmds-interface-typeahead-multi-value-text-color',
        category: categories.local,
        displayProperty: 'background',
    },
    {
        description: 'Menu background colour',
        id: 'cmds-typeahead-menu-background-color',
        value: '--cmds-interface-typeahead-menu-background-color',
        category: categories.local,
        displayProperty: 'background',
    },
    {
        description: 'Menu border colour',
        id: 'cmds-typeahead-menu-border-color',
        value: '--cmds-interface-typeahead-menu-border-color',
        category: categories.local,
        displayProperty: 'background',
    },
    {
        description: 'Menu text colour',
        id: 'cmds-typeahead-menu-text-color',
        value: '--cmds-interface-typeahead-menu-text-color',
        category: categories.local,
        displayProperty: 'background',
    },
    {
        description: 'Menu option text colour',
        id: 'cmds-typeahead-option-text-color',
        value: '--cmds-interface-typeahead-option-text-color',
        category: categories.local,
        displayProperty: 'background',
    },
    {
        description: 'Menu option hover background colour',
        id: 'cmds-typeahead-option-hover-background-color',
        value: '--cmds-interface-typeahead-option-hover-background-color',
        category: categories.local,
        displayProperty: 'background',
    },
    {
        description: 'Menu option hover text colour',
        id: 'cmds-typeahead-option-hover-text-color',
        value: '--cmds-interface-typeahead-option-hover-text-color',
        category: categories.local,
        displayProperty: 'background',
    },
    {
        description: 'Menu option selected background colour',
        id: 'cmds-typeahead-option-selected-background-color',
        value: '--cmds-interface-typeahead-option-selected-background-color',
        category: categories.local,
        displayProperty: 'background',
    },
    {
        description: 'Menu option selected text colour',
        id: 'cmds-typeahead-option-selected-text-color',
        value: '--cmds-interface-typeahead-option-selected-text-color',
        category: categories.local,
        displayProperty: 'background',
    },
];

module.exports = variables;
