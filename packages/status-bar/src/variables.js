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
		'id': '$cmds-status-bar-height',
		'value': '4',
		category: categories.size,
	},
	{
		'id': '$cmds-status-bar-gap-background-color',
		'value': '$cmds-g-color-white',
		category: categories.color,
	},
	{
		'id': '$cmds-status-bar-gap-width',
		'value': '4',
		category: categories.size,
	},
	{
		'id': '$cmds-status-bar-gap-zindex-layer',
		'value': '1',
		category: categories.layer,
	},
	{
		'id': '$cmds-status-bar-spacing-above',
		'value': '$cmds-g-space-tiny',
		category: categories.spacing,
	},
	{
		'id': '$cmds-status-bar-step-unfinished-background-color',
		'value': '$cmds-g-color-grey-200',
		category: categories.color,
	},
	{
		'id': '$cmds-status-bar-step-1-background-color',
		'value': '$cmds-g-color-red-700',
		category: categories.color,
	},
	{
		'id': '$cmds-status-bar-step-2-background-color',
		'value': '$cmds-g-color-orange-400',
		category: categories.color,
	},
	{
		'id': '$cmds-status-bar-step-3-background-color',
		'value': '$cmds-g-color-green-400',
		category: categories.color,
	},
];

module.exports = variables;