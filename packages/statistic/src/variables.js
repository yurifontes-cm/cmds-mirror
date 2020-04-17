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
		'id': '$cmds-statistic-text-color',
		'value': '$cmds-g-color-text-secondary-medium',
		category: categories.color,
	},
	{
		'id': '$cmds-statistic-label-font-size',
		'value': '$cmds-g-font-size-small',
		category: categories.type,
	},
	{
		'id': '$cmds-statistic-label-font-weight',
		'value': '$cmds-g-font-weight-normal',
		category: categories.type,
	},
	{
		'id': '$cmds-statistic-value-spacing-above',
		'value': '$cmds-g-spacing-x-small',
		category: categories.spacing,
	},
	{
		'id': '$cmds-statistic-value-font-size',
		'value': '$cmds-g-font-size-large + 2',
		category: categories.type,
	},
	{
		'id': '$cmds-statistic-status-badge-spacing',
		'value': '$cmds-g-spacing-x-small',
		category: categories.spacing,
	},
	{
		'id': '$cmds-statistic-supplementary-label-font-size',
		'value': '$cmds-g-font-size-x-small',
		category: categories.type,
	},
	{
		'id': '$cmds-statistic-supplementary-label-spacing-above',
		'value': '$cmds-g-spacing-2x-small',
		category: categories.spacing,
	},
];

module.exports = variables;