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
        id: '$cmds-file-input-border-color',
        value: '$cmds-g-color-border-primary',
        category: categories.border,
        displayProperty: 'background',
    },
    {
        id: '$cmds-file-input-hover-border-color',
        value: '$cmds-g-color-border-primary-light',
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
        id: '$cmds-file-input-focus-outer-ring-color',
        value: '$cmds-g-color-blue-500',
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
        id: '$cmds-file-input-button-box-shadow',
        value: 'inset 0 1px 0 0 $cmds-g-color-white',
        category: categories.shadow,
        displayProperty: 'box-shadow',
    },
    {
        id: '$cmds-g-color-bg-light',
        value: '$cmds-g-color-white',
        category: categories.color,
        displayProperty: 'background',
    },
];

module.exports = variables;