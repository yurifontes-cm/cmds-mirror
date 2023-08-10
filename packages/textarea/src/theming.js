const categories = {
    color: 'Color',
    type: 'Typography',
    size: 'Size',
    spacing: 'Spacing',
    border: 'Border',
    shadow: 'Shadow',
    layer: 'Layers',
    motion: 'Motion',
};

const variables = [
    {
        description: 'Background', // What it is
        usesGlobalTheme: true, // indicates its part of the global theme
        id: 'cmds-textarea-background', // used only for unique key
        value: '--cmds-g-form-background-color', // the actual value to map to
        category: categories.color, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Text color', // What it is
        usesGlobalTheme: true, // if its global or not
        id: 'cmds-textarea-text-color', // used only for unique key
        value: '--cmds-g-form-text-color', // the actual value to map to
        category: categories.color, // for categorization
        displayProperty: 'background',// for swatch
    },
    {
        description: 'Border color', // What it is
        usesGlobalTheme: true, // indicates its part of the global theme
        id: 'cmds-textarea-border-color', // used only for unique key
        value: '--cmds-g-form-border-color', // the actual value to map to
        category: categories.color, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Hover Border color', // What it is
        usesGlobalTheme: true, // indicates its part of the global theme
        id: 'cmds-textarea-hover-border-color', // used only for unique key
        value: '--cmds-g-form-hover-border-color', // the actual value to map to
        category: categories.color, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Hover Shadow color', // What it is
        usesGlobalTheme: true, // indicates its part of the global theme
        id: 'cmds-textarea-hover-shadow-color', // used only for unique key
        value: '--cmds-g-form-hover-shadow-color', // the actual value to map to
        category: categories.color, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Focus ring inner color', // What it is
        usesGlobalTheme: true, // indicates its part of the global theme
        id: 'cmds-textarea-focus-ring-inner-color', // used only for unique key
        value: '--cmds-g-form-focus-inner-ring-color', // the actual value to map to
        category: categories.color, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Focus ring outer color', // What it is
        usesGlobalTheme: true, // indicates its part of the global theme
        id: 'cmds-textarea-focus-ring-outer-color', // used only for unique key
        value: '--cmds-g-form-focus-outer-ring-color', // the actual value to map to
        category: categories.color, // for categorization
        displayProperty: 'background', // for swatch
    },
];

module.exports = variables;
