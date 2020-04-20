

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
		'id': '$cmds-bar-chart-background-default',
		'value': '$cmds-g-color-bg-medium',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-bar-chart-height',
		'value': '8',
		category: categories.size,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-bar-chart-background-green',
		'value': '$cmds-g-color-green-300',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-bar-chart-background-blue',
		'value': '$cmds-g-color-blue-500',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-bar-chart-background-dark-grey',
		'value': '$cmds-g-color-grey-900',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-bar-chart-background-orange',
		'value': '$cmds-g-color-orange-400',
		category: categories.color,
		displayProperty: 'background',
	},
];

module.exports = variables;