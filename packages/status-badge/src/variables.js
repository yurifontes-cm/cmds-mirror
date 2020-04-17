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
		'id': '$cmds-status-badge-font-size',
		'value': '12',
		category: categories.type,
	},
	{
		'id': '$cmds-status-badge-line-height',
		'value': '1',
		category: categories.type,
	},
	{
		'id': '$cmds-status-badge-font-weight',
		'value': '$cmds-g-font-weight-normal',
		category: categories.type,
	},
	{
		'id': '$cmds-status-badge-border-radius',
		'value': '2',
		category: categories.border,
	},
	{
		'id': '$cmds-status-badge-spacing-inside',
		'value': '4',
		category: categories.spacing,
	},
	{
		'id': '$cmds-status-badge-min-width',
		'value': '55',
		category: categories.size,
	},
	{
		'id': '$cmds-status-badge-background-color',
		'value': '$cmds-g-color-grey-200',
		category: categories.color,
	},
	{
		'id': '$cmds-status-badge-text-color',
		'value': '$cmds-g-color-grey-900',
		category: categories.color,
	},
	{
		'id': '$cmds-status-badge-status-positive-background-color',
		'value': '$cmds-g-color-green-100',
		category: categories.color,
	},
	{
		'id': '$cmds-status-badge-status-positive-text-color',
		'value': '$cmds-g-color-green-900',
		category: categories.color,
	},
	{
		'id': '$cmds-status-badge-status-negative-background-color',
		'value': '$cmds-g-color-red-100',
		category: categories.color,
	},
	{
		'id': '$cmds-status-badge-status-negative-text-color',
		'value': '$cmds-g-color-red-900',
		category: categories.color,
	},
];

module.exports = variables;