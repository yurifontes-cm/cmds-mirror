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
        id: '$cmds-button-focus-inner-ring-color',
        value: '$cmds-g-form-focus-inner-ring-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-focus-outer-ring-color',
        value: '$cmds-g-form-focus-outer-ring-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-background',
        value: '$cmds-g-button-primary-background-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-text-color',
        value: '$cmds-g-button-primary-text-color',
        category: categories.color,
        displayProperty: 'background',
    },
    // hover
    {
        id: '$cmds-button-hover-background',
        value: '$cmds-g-button-primary-hover-background-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-hover-text-color',
        value: '$cmds-g-button-primary-text-color',
        category: categories.color,
        displayProperty: 'background',
    },
    // focus
    {
        id: '$cmds-button-focus-background',
        value: '$cmds-g-button-primary-background-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-focus-text-color',
        value: '$cmds-g-button-primary-text-color',
        category: categories.color,
        displayProperty: 'background',
    },
    // active
    {
        id: '$cmds-button-active-background',
        value: '$cmds-g-button-primary-background-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-active-text-color',
        value: '$cmds-g-button-primary-text-color',
        category: categories.color,
        displayProperty: 'background',
    },
    // disabled

    {
        id: '$cmds-button-disabled-background',
        value: '$cmds-g-button-primary-disabled-background-color',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-button-disabled-text-color',
        value: '$cmds-g-button-primary-disabled-text-color',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-button-border-color',
        value: '$cmds-g-button-primary-border-color',
        category: categories.color,
        displayProperty: 'background',
    },

    // secondary
    {
        id: '$cmds-button-secondary-background',
        value: '$cmds-g-button-secondary-background-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-secondary-text-color',
        value: '$cmds-g-button-secondary-text-color',
        category: categories.color,
        displayProperty: 'background',
    },

    // secondary hover
    {
        id: '$cmds-button-secondary-hover-background',
        value: '$cmds-g-button-secondary-hover-background-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-secondary-hover-text-color',
        value: '$cmds-g-button-secondary-text-color',
        category: categories.color,
        displayProperty: 'background',
    },
    // secondary focus
    {
        id: '$cmds-button-secondary-focus-background',
        value: '$cmds-g-button-secondary-background-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-secondary-focus-text-color',
        value: '$cmds-g-button-secondary-text-color',
        category: categories.color,
        displayProperty: 'background',
    },

    //secondary active
    {
        id: '$cmds-button-secondary-active-background',
        value: '$cmds-g-button-secondary-background-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-secondary-active-text-color',
        value: '$cmds-g-button-secondary-text-color',
        category: categories.color,
        displayProperty: 'background',
    },
    // secondary disabled

    {
        id: '$cmds-button-secondary-disabled-background',
        value: '$cmds-g-button-secondary-disabled-background-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-secondary-disabled-text-color',
        value: '$cmds-g-button-secondary-disabled-text-color',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-button-flat-primary-disabled-border-color',
        value: '$cmds-g-button-primary-disabled-border-color',
        category: categories.color,
        displayProperty: 'background',
    },

    // link
    {
        id: '$cmds-button-link-text-color',
        value: '$cmds-g-color-link',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-link-focus-inner-ring-color',
        value: '$cmds-g-form-focus-inner-ring-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-link-focus-outer-ring-color',
        value: '$cmds-g-form-focus-outer-ring-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-link-hover-text-color',
        value: '$cmds-g-button-link-hover-text-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-link-active-text-color',
        value: '$cmds-g-button-link-hover-text-color',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-button-link-focus-text-color',
        value: '$cmds-g-color-link',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-button-link-visited-text-color',
        value: '$cmds-g-color-link',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-button-link-disabled-text-color',
        value: '$cmds-g-color-link',
        category: categories.color,
        displayProperty: 'background',
    },

    // link secondary
    {
        id: '$cmds-button-link-secondary-text-color',
        value: '$cmds-g-color-link-secondary',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-link-secondary-focus-inner-ring-color',
        value: '$cmds-g-form-focus-inner-ring-color',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-button-link-secondary-hover-text-color',
        value: '$cmds-g-color-text-primary',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-link-secondary-active-text-color',
        value: '$cmds-g-color-text-primary',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-button-link-secondary-focus-text-color',
        value: '$cmds-g-color-link-secondary',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-link-secondary-visited-text-color',
        value: '$cmds-g-color-link-secondary',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-link-secondary-disabled-text-color',
        value: '$cmds-g-color-link-secondary',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-link-secondary-focus-outer-ring-color',
        value: '$cmds-g-color-border-primary',
        category: categories.color,
        displayProperty: 'background',
    },


    // outline
    {
        id: '$cmds-button-outline-background',
        value: '$cmds-g-button-outline-background-color',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-button-outline-text-color',
        value: '$cmds-g-button-outline-text-color',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-button-outline-hover-background',
        value: '$cmds-g-button-outline-background-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-outline-hover-text-color',
        value: '$cmds-g-button-outline-text-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-outline-focus-background',
        value: '$cmds-g-button-outline-background-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-outline-focus-text-color',
        value: '$cmds-g-button-outline-text-color',
        category: categories.color,
        displayProperty: 'background',
    },

    {
        id: '$cmds-button-outline-active-background',
        value: '$cmds-g-button-outline-background-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-outline-active-text-color',
        value: '$cmds-g-button-outline-text-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-outline-disabled-background',
        value: '$cmds-g-button-outline-background-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-outline-disabled-text-color',
        value: '$cmds-g-button-outline-disabled-text-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-outline-hover-border-color',
        value: '$cmds-g-button-outline-hover-border-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-outline-focus-border-color',
        value: ' $cmds-g-button-outline-focus-border-color',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-outline-disabled-border-color',
        value: '$cmds-g-button-outline-disabled-border-color',
        category: categories.color,
        displayProperty: 'background',
    },

    // text (8)

    // end text


    {
        id: '$cmds-button-border-radius',
        value: '$cmds-g-border-radius-small',
        category: categories.border,
        displayProperty: 'border-radius',
    },
    {
        id: '$cmds-button-small-font-size',
        value: '$cmds-g-font-size-x-small',
        category: categories.type,
        displayProperty: 'font-size',
    },
    {
        id: '$cmds-button-link-destructive-color',
        value: '$cmds-g-color-red-700',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-button-padding-ends',
        value: '$cmds-g-spacing-small',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-button-padding-sides',
        value: '$cmds-g-spacing-large',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-button-small-padding-ends',
        value: '$cmds-g-spacing-x-small',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-button-small-padding-sides',
        value: '$cmds-g-spacing-small',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-button-small-appearance-outline-padding-ends',
        value: '$cmds-g-space-micro',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-button-small-appearance-outline-padding-sides',
        value: '$cmds-g-space-small',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-button-small-appearance-text-padding-ends',
        value: '$cmds-g-space-micro',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-button-small-appearance-text-padding-sides',
        value: '$cmds-g-space-small',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-button-transition',
        value: '0.1s',
        category: categories.motion,
        displayProperty: 'transition',
    },
];

module.exports = variables;
