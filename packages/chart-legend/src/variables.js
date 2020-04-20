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
		'id': '$cmds-chart-legend-color',
		'value': '$cmds-g-color-grey-700',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-chart-legend-font-size',
		'value': '$cmds-g-font-size-small',
		category: categories.type,
		displayProperty: 'font-size',
	},
	{
		'id': '$cmds-chart-legend-item-size',
		'value': '12',
		category: categories.size,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-chart-legend-background-xx-light',
		'value': '$cmds-g-color-blue-100',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-chart-legend-background-x-light',
		'value': '$cmds-g-color-blue-300',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-chart-legend-background-light',
		'value': '$cmds-g-color-blue-500',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-chart-legend-background-medium',
		'value': '$cmds-g-color-blue-700',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-chart-legend-background-dark',
		'value': '$cmds-g-color-blue-900',
		category: categories.color,
		displayProperty: 'background',
	},
];

module.exports = variables;