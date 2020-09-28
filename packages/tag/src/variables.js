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
		'id': '$cmds-tag-spacing',
		'value': '6',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-tag-border-radius',
		'value': '3',
		category: categories.border,
		displayProperty: 'border',
	},
	{
		'id': '$cmds-tag-font-size',
		'value': '12',
		category: categories.type,
		displayProperty: 'font-size',
	},
];

module.exports = variables;