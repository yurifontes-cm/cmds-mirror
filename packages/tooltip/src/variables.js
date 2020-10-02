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
		displayProperty: 'background',
	},
	{
		'id': '$cmds-tooltip-border-color',
		'value': '$cmds-g-color-border-primary',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-tooltip-border-radius',
		'value': '4',
		category: categories.border,
		displayProperty: 'border-radius',
	},
	{
		'id': '$cmds-tooltip-shadow',
		'value': '0 2px 4px 0 rgba($cmds-g-color-grey-900, 0.2)',
		category: categories.shadow,
		displayProperty: 'box-shadow',
	},
	{
		'id': '$cmds-tooltip-text-color',
		'value': '$cmds-g-color-grey-900',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-tooltip-font-size',
		'value': '$cmds-g-font-size-small',
		category: categories.type,
		displayProperty: 'font-size',
	},
	{
		'id': '$cmds-tooltip-spacing-inside',
		'value': '$cmds-g-spacing',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-tooltip-width',
		'value': '268',
		category: categories.size,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-tooltip-inner-zindex-layer',
		'value': '3',
		category: categories.layer,
		displayProperty: 'z-index',
	},
	{
		'id': '$cmds-tooltip-arrow-height',
		'value': '14',
		category: categories.size,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-tooltip-arrow-width',
		'value': '28',
		category: categories.size,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-tooltip-arrow-color',
		'value': '$cmds-g-color-white',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-tooltip-arrow-border-color',
		'value': '$cmds-g-color-border-primary',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-tooltip-arrow-shadow',
		'value': '0 2px 4px 0 rgba($cmds-g-color-grey-900, 0.2)',
		category: categories.shadow,
		displayProperty: 'box-shadow',
	},
	{
		'id': '$cmds-tooltip-arrow-size',
		'value': '14',
		category: categories.size,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-tooltip-type-infotip-background-color',
		'value': '$cmds-g-color-almost-black',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-tooltip-type-infotip-text-color',
		'value': '$cmds-g-color-white',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-tooltip-type-infotip-arrow-color',
		'value': '$cmds-g-color-almost-black',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-tooltip-type-infotip-spacing-inside-ends',
		'value': '$cmds-g-space-tiny',
		category: categories.spacing,
		displayProperty: 'padding',
	},
];

module.exports = variables;