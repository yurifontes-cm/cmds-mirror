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
		displayProperty: 'background',
	},
	{
		'id': '$cmds-statistic-empty-state-text-color',
		'value': '$cmds-g-color-text-secondary-medium',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-statistic-title-font-size',
		'value': '$cmds-g-font-size-small',
		category: categories.type,
		displayProperty: 'font-size',
	},
	{
		'id': '$cmds-statistic-title-font-weight',
		'value': '$cmds-g-font-weight-normal',
		category: categories.type,
		displayProperty: 'font-weight',
	},
	{
		'id': '$cmds-statistic-value-spacing-above',
		'value': '$cmds-g-spacing-x-small',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-statistic-value-font-size',
		'value': '$cmds-g-font-size-large',
		category: categories.type,
		displayProperty: 'font-size',
	},
	{
		'id': '$cmds-statistic-status-badge-spacing',
		'value': '$cmds-g-spacing-x-small',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-statistic-description-font-size',
		'value': '$cmds-g-font-size-x-small',
		category: categories.type,
		displayProperty: 'font-size',
	},
	{
		'id': '$cmds-statistic-description-spacing-above',
		'value': '$cmds-g-spacing-2x-small',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-statistic-indicator-dimensions',
		'value': '12',
		category: categories.spacing,
		displayProperty: 'padding',
	},
];

module.exports = variables;