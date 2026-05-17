const categories = {
    global: 'Global',
    local: 'Local',
};

const variables = [
    {
        description: 'Text color', // What it is
        id: 'cmds-codeblock-text-color', // used only for unique key
        value: '--cmds-interface-codeblock-text-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Background color', // What it is
        id: 'cmds-codeblock-background-color', // used only for unique key
        value: '--cmds-interface-codeblock-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Border color', // What it is
        id: 'cmds-codeblock-border-color', // used only for unique key
        value: '--cmds-interface-codeblock-border-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'HTML tag color', // What it is
        id: 'cmds-codeblock-html-tag-color', // used only for unique key
        value: '--cmds-interface-codeblock-html-tag-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'CSS selector color', // What it is
        id: 'cmds-codeblock-css-selector-color', // used only for unique key
        value: '--cmds-interface-codeblock-css-selector-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'CSS property color', // What it is
        id: 'cmds-codeblock-css-property-color', // used only for unique key
        value: '--cmds-interface-codeblock-css-property-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'CSS attribute name color', // What it is
        id: 'cmds-codeblock-css-attribute-name-color', // used only for unique key
        value: '--cmds-interface-codeblock-css-attribute-name-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'CSS attribute value color', // What it is
        id: 'cmds-codeblock-css-attribute-value-color', // used only for unique key
        value: '--cmds-interface-codeblock-css-attribute-value-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'JS keyword color', // What it is
        id: 'cmds-codeblock-js-keyword-color', // used only for unique key
        value: '--cmds-interface-codeblock-js-keyword-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'JS class color', // What it is
        id: 'cmds-codeblock-js-class-color', // used only for unique key
        value: '--cmds-interface-codeblock-js-class-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'JS function color', // What it is
        id: 'cmds-codeblock-js-function-color', // used only for unique key
        value: '--cmds-interface-codeblock-js-function-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'No syntax color', // What it is
        id: 'cmds-codeblock-no-syntax-color', // used only for unique key
        value: '--cmds-interface-codeblock-no-syntax-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Comment color', // What it is
        id: 'cmds-codeblock-comment-color', // used only for unique key
        value: '--cmds-interface-codeblock-comment-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Selected code color', // What it is
        id: 'cmds-codeblock-select-color', // used only for unique key
        value: '--cmds-interface-codeblock-select-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Suffix text color', // What it is
        id: 'cmds-codeblock-suffix-text-color', // used only for unique key
        value: '--cmds-interface-codeblock-suffix-text-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Secondary button background colour', // What it is
        id: 'cmds-button-secondary-background-color', // used only for unique key
        value: '--cmds-g-button-secondary-background-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Secondary button border colour', // What it is
        id: 'cmds-button-secondary-border-color', // used only for unique key
        value: '--cmds-g-button-secondary-border-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Secondary button text colour', // What it is
        id: 'cmds-button-secondary-text-color', // used only for unique key
        value: '--cmds-g-button-secondary-text-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Secondary button hover background colour', // What it is
        id: 'cmds-button-secondary-hover-background-color', // used only for unique key
        value: '--cmds-g-button-secondary-hover-background-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Button focus inner ring colour', // What it is
        id: 'cmds-button-focus-inner-ring-color', // used only for unique key
        value: '--cmds-g-form-focus-inner-ring-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Button focus outer ring colour', // What it is
        id: 'cmds-button-focus-outer-ring-color', // used only for unique key
        value: '--cmds-g-form-focus-outer-ring-color', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background', // for swatch
    },
];

module.exports = variables;
