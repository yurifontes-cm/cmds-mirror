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
		'id': '$cmds-box-background-color',
		'value': '$cmds-g-color-white',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-box-border-color',
		'value': '$cmds-g-color-border-primary',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-box-shadow-color',
		'value': 'rgba(142, 154, 173, 0.1)',
		category: categories.shadow,
		displayProperty: 'box-shadow',
	},
	{
		'id': '$cmds-box-border-radius',
		'value': '$cmds-g-border-radius-small',
		category: categories.border,
		displayProperty: 'border',
	},
	{
		'id': '$cmds-box-dark-background-color',
		'value': '$cmds-g-color-bg-light',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-box-close-icon-color',
		'value': '$cmds-g-color-grey-700',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-box-close-icon-hover-color',
		'value': '$cmds-g-color-grey-500',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-box-close-icon-vertical-spacing',
		'value': '16',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-box-close-icon-horizontal-spacing',
		'value': '20',
		category: categories.spacing,
	},
];

module.exports = variables;