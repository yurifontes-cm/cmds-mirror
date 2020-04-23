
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
		'id': '$cmds-activity-gauge-heading-text-color',
		'value': '$cmds-g-color-text-secondary-medium',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-activity-gauge-heading-font-size',
		'value': '$cmds-g-font-size-small',
		category: categories.type,
		displayProperty: 'font-size',
	},
	{
		'id': '$cmds-activity-gauge-heading-font-weight',
		'value': '$cmds-g-font-weight-normal',
		category: categories.type,
		displayProperty: 'font-weight',
	},
	{
		'id': '$cmds-activity-gauge-inner-size',
		'value': '160',
		category: categories.size,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-activity-gauge-info-size',
		'value': '144',
		category: categories.size,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-activity-gauge-percentage-value-font-size',
		'value': '$cmds-g-font-size-large + 2',
		category: categories.type,
		displayProperty: 'font-size',
	},
	{
		'id': '$cmds-activity-gauge-tooltip-label-color',
		'value': '$cmds-g-color-text-secondary-medium',
		category: categories.color,
		displayProperty: 'background',

	},
	{
		'id': '$cmds-activity-gauge-tooltip-label-font-size',
		'value': '$cmds-g-font-size-2x-small',
		category: categories.type,
		displayProperty: 'font-size',
	},
	{
		'id': '$cmds-activity-gauge-tooltip-text-size',
		'value': '$cmds-g-font-size-large + 2',
		category: categories.type,
		displayProperty: 'font-size',
	},
	{
		'id': '$cmds-activity-gauge-tooltip-condensed-text-size',
		'value': '$cmds-g-font-size',
		category: categories.type,
		displayProperty: 'font-size',
	},
	{
		'id': '$cmds-activity-gauge-ring-inner-color',
		'value': '$cmds-g-color-bg-light',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-activity-gauge-ring-outer-color',
		'value': '$cmds-g-color-blue-500',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-activity-gauge-ring-comparison-color',
		'value': '$cmds-g-color-blue-100',
		category: categories.color,
		displayProperty: 'background',
	},
];

module.exports = variables;