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
		'id': '$cmds-spinner-color',
		'value': '$cmds-g-color-grey-700',
		category: categories.color,
	},
	{
		'id': '$cmds-spinner-full-zindex-layer',
		'value': '$cmds-g-layer-loader',
		category: categories.layer,
	},
	{
		'id': '$cmds-spinner-size',
		'value': '24',
		category: categories.size,
	},
	{
		'id': '$cmds-spinner-thickness',
		'value': '2',
		category: categories.size,
	},
	{
		'id': '$cmds-spinner-base-font-size',
		'value': '$cmds-g-font-size',
		category: categories.size,
	},
	{
		'id': '$cmds-spinner-large-font-size',
		'value': '$cmds-g-font-size-4x-large',
		category: categories.size,
	},
];

module.exports = variables;