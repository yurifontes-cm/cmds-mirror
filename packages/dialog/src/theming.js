const categories = {
    global: 'Global',
    local: 'Local',
};

const variables = [
    {
        description: 'Dialog overlay background colour', // What it is
        id: 'cmds-dialog-overlay-background-color', // used only for unique key
        value: '--cmds-interface-dialog-overlay-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Dialog box background colour', // What it is
        id: 'cmds-dialog-inner-wrapper-background-color', // used only for unique key
        value: '--cmds-interface-dialog-inner-wrapper-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Dialog box border colour', // What it is
        id: 'cmds-dialog-inner-wrapper-border-color', // used only for unique key
        value: '--cmds-interface-dialog-inner-wrapper-border-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },

    {
        description: 'Dialog box shadow', // What it is
        id: 'cmds-dialog-inner-wrapper-box-shadow', // used only for unique key
        value: '--cmds-interface-dialog-inner-wrapper-box-shadow', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'box-shadow', // for swatch
    },
    {
        description: 'Dialog takeover background colour', // What it is
        id: 'cmds-dialog-takeover-background-color', // used only for unique key
        value: '--cmds-interface-dialog-takeover-background-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'Divider border colour', // What it is
        id: 'cmds-dialog-divider-border-color', // used only for unique key
        value: '--cmds-interface-dialog-divider-border-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'CreateDialog panel border colour', // What it is
        id: 'cmds-create-dialog-panel-border-color', // used only for unique key
        value: '--cmds-interface-create-dialog-panel-border-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
    {
        description: 'CreateDialog panel focus ring colour', // What it is
        id: 'cmds-create-dialog-panel-focus-ring-color', // used only for unique key
        value: '--cmds-interface-create-dialog-panel-focus-ring-color', // the actual value to map to
        category: categories.local, // for categorization
        displayProperty: 'background', // for swatch
    },
];

module.exports = variables;
