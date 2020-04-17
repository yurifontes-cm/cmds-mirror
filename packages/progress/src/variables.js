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
		'id': '$cmds-progress-heading-font-size',
		'value': '$cmds-g-font-size',
		category: categories.type,
	},
	{
		'id': '$cmds-progress-heading-font-weight',
		'value': '$cmds-g-font-weight-semi-bold',
		category: categories.type,
	},
	{
		'id': '$cmds-progress-heading-spacing-below',
		'value': '$cmds-g-spacing-x-small',
		category: categories.spacing,
	},
	{
		'id': '$cmds-progress-svg-border-radius',
		'value': '15',
		category: categories.border,
	},
	{
		'id': '$cmds-progress-background-stroke',
		'value': '$cmds-g-color-grey-200',
		category: categories.color,
	},
	{
		'id': '$cmds-progress-green-background-color',
		'value': '$cmds-g-legacy-color-green-600',
		category: categories.color,
	},
	{
		'id': '$cmds-progress-yellow-background-color',
		'value': '$cmds-g-color-yellow',
		category: categories.color,
	},
	{
		'id': '$cmds-progress-path-stroke-width',
		'value': '4',
		category: categories.size,
	},
];

module.exports = variables;