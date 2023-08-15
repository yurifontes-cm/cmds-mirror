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
		id: '$cmds-select-background',
		value: '$cmds-g-color-white',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		id: '$cmds-select-text-color',
		value: '$cmds-g-form-text-color',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		id: '$cmds-select-border-color',
		value: '$cmds-g-form-border-color',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		id: '$cmds-select-hover-border-color',
		value: '$cmds-g-form-hover-border-color',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		id: '$cmds-select-hover-shadow-color',
		value: '$cmds-g-form-hover-shadow-color',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		id: '$cmds-select-focus-border-color',
		value: '$cmds-g-form-focus-border-color',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		id: '$cmds-select-focus-inner-ring-color',
		value: '$cmds-g-form-focus-inner-ring-color',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		id: '$cmds-select-focus-outer-ring-color',
		value: '$cmds-g-form-focus-outer-ring-color',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		id: '$cmds-select-line-height',
		value: '1.5',
		category: categories.type,
        displayProperty: 'line-height',
	},
	{
		id: '$cmds-select-connect-right-spacing',
		value: '$cmds-g-form-connect-right-spacing',
		category: categories.spacing,
        displayProperty: 'padding',
	},
];

module.exports = variables;