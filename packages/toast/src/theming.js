const categories = {
    global: 'global',
    local: 'local',
};

// this one also has the icon stuff, not sure if i should put it in here?

const variables = [
    // global
    {
        description: 'Text color', // What it is
        id: 'cmds-toast-text-color', // used only for unique key
        value: '--cmds-g-color-text-primary', // the actual value to map to
        category: categories.global, // for categorization
        displayProperty: 'background',// for swatch
    },


    // non global
    {
        description: 'Background color', // What it is
        id: 'cmds-toast-background-color', // used only for unique key
        value: '--cmds-interface-toast-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background',// for swatch
    },
    {
        description: 'Box shadow', // What it is
        id: 'cmds-toast-box-shadow', // used only for unique key
        value: '--cmds-interface-toast-box-shadow', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background',// for swatch
    },
    {
        description: 'Border color', // What it is
        id: 'cmds-toast-border-color', // used only for unique key
        value: '--cmds-interface-toast-border-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background',// for swatch
    },
    {
        description: 'Success color', // What it is
        id: 'cmds-toast-success-background-color', // used only for unique key
        value: '--cmds-interface-toast-appearance-success-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background',// for swatch
    },
    {
        description: 'Caution color', // What it is
        id: 'cmds-toast-caution-background-color', // used only for unique key
        value: '--cmds-interface-toast-appearance-caution-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background',// for swatch
    },
    {
        description: 'Error color', // What it is
        id: 'cmds-toast-error-background-color', // used only for unique key
        value: '--cmds-interface-toast-appearance-error-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background',// for swatch
    },
];

module.exports = variables;