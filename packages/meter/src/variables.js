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
		'id': '$cmds-meter-length',
		'value': '65px',
		category: categories.size,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-meter-stroke-width',
		'value': '10px',
		category: categories.size,
		displayProperty: 'padding',
	},
];

module.exports = variables;