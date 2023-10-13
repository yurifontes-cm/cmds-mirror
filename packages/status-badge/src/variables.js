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
		displayProperty: 'font-size',
	},
	{
		'id': '$cmds-status-badge-line-height',
		'value': '1',
		category: categories.type,
		displayProperty: 'line-height',
	},
	{
		'id': '$cmds-status-badge-font-weight',
		'value': '$cmds-g-font-weight-normal',
		category: categories.type,
		displayProperty: 'font-weight',
	},
	{
		'id': '$cmds-status-badge-border-radius',
		'value': '2',
		category: categories.border,
		displayProperty: 'border-radius',
	},
	{
		'id': '$cmds-status-badge-spacing-inside',
		'value': '4',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-status-badge-min-width',
		'value': '55',
		category: categories.size,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-status-badge-background-color',
		'value': '$cmds-g-color-grey-200',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-status-badge-text-color',
		'value': '$cmds-g-color-text-primary',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-status-badge-status-positive-background-color',
		'value': '$cmds-g-color-green-100',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-status-badge-status-positive-text-color',
		'value': '$cmds-g-color-green-900',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-status-badge-status-negative-background-color',
		'value': '$cmds-g-color-red-100',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-status-badge-status-negative-text-color',
		'value': '$cmds-g-color-red-900',
		category: categories.color,
		displayProperty: 'background',
	},
];

module.exports = variables;