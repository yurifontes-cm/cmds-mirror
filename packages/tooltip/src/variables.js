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
		'id': '$cmds-tooltip-background-color',
		'value': '$cmds-g-color-white',
		category: categories.color,
	},
	{
		'id': '$cmds-tooltip-border-color',
		'value': '$cmds-g-color-border-primary',
		category: categories.color,
	},
	{
		'id': '$cmds-tooltip-border-radius',
		'value': '4',
		category: categories.border,
	},
	{
		'id': '$cmds-tooltip-shadow',
		'value': '0 2px 4px 0 rgba($cmds-g-color-grey-900, 0.2)',
		category: categories.shadow,
	},
	{
		'id': '$cmds-tooltip-text-color',
		'value': '$cmds-g-color-grey-900',
		category: categories.color,
	},
	{
		'id': '$cmds-tooltip-font-size',
		'value': '$cmds-g-font-size-small',
		category: categories.type,
	},
	{
		'id': '$cmds-tooltip-spacing-inside',
		'value': '$cmds-g-spacing',
		category: categories.spacing,
	},
	{
		'id': '$cmds-tooltip-width',
		'value': '268',
		category: categories.size,
	},
	{
		'id': '$cmds-tooltip-inner-zindex-layer',
		'value': '3',
		category: categories.layer,
	},
	{
		'id': '$cmds-tooltip-arrow-height',
		'value': '14',
		category: categories.size,
	},
	{
		'id': '$cmds-tooltip-arrow-width',
		'value': '28',
		category: categories.size,
	},
	{
		'id': '$cmds-tooltip-arrow-color',
		'value': '$cmds-g-color-white',
		category: categories.color,
	},
	{
		'id': '$cmds-tooltip-arrow-border-color',
		'value': '$cmds-g-color-border-primary',
		category: categories.color,
	},
	{
		'id': '$cmds-tooltip-arrow-shadow',
		'value': '0 2px 4px 0 rgba($cmds-g-color-grey-900, 0.2)',
		category: categories.shadow,
	},
	{
		'id': '$cmds-tooltip-arrow-size',
		'value': '14',
		category: categories.size,
	},
];

module.exports = variables;