const categories = {
	color: 'Color',
	type: 'Typography',
	size: 'Size',
	spacing: 'Spacing',
	border: 'Border',
	shadow: 'Shadow',
	layer: 'Layers',
	motion: 'Motion',
}

const variables = [
    {
        id: '$cmds-file-input-background',
        value: '$cmds-g-form-background-color',
        category: categories.border,
        displayProperty: 'background',
    },

    {
        id: '$cmds-file-input-text-color',
        value: '$cmds-g-form-text-color',
        category: categories.border,
        displayProperty: 'background',
    },

    {
        id: '$cmds-file-input-border-color',
        value: '$cmds-g-form-border-color',
        category: categories.border,
        displayProperty: 'background',
    },

    {
        id: '$cmds-file-input-hover-border-color',
        value: '$cmds-g-form-hover-border-color',
        category: categories.border,
        displayProperty: 'background',
    },

    {
        id: '$cmds-file-input-hover-shadow-color',
        value: '$cmds-g-form-hover-shadow-color',
        category: categories.border,
        displayProperty: 'background',
    },

    {
        id: '$cmds-file-input-focus-border-color',
        value: '$cmds-g-form-focus-border-color',
        category: categories.border,
        displayProperty: 'background',
    },

    {
        id: '$cmds-file-input-focus-inner-ring-color',
        value: '$cmds-g-form-focus-inner-ring-color',
        category: categories.border,
        displayProperty: 'background',
    },

    {
        id: '$cmds-file-input-focus-outer-ring-color',
        value: '$cmds-g-form-focus-outer-ring-color',
        category: categories.border,
        displayProperty: 'background',
    },

    {
        id: '$cmds-file-input-button-border-color',
        value: '$cmds-g-color-border-primary',
        category: categories.border,
        displayProperty: 'background',
    },
    {
        id: '$cmds-file-input-button-background-color',
        value: '$cmds-g-color-white',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-file-input-hover-button-background-color',
        value: '$cmds-g-color-bg-light',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-file-input-button-text-color',
        value: '$cmds-g-color-text-primary',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        id: '$cmds-file-input-padding-vertical',
        value: '$cmds-g-space-mini',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-file-input-padding-horizontal',
        value: '$cmds-g-space-regular',
        category: categories.spacing,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-file-input-height',
        value: '$cmds-g-form-min-height',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        id: '$cmds-file-input-min-height',
        value: '$cmds-g-form-min-height',
        category: categories.size,
        displayProperty: 'padding',
    },
];

module.exports = variables;