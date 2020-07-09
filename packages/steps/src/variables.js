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
		'id': '$cmds-steps-step-height',
		'value': '28',
		category: categories.size,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-steps-border-color',
		'value': '$cmds-g-color-border-primary',
		category: categories.border,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-steps-inactive-color',
		'value': '$cmds-g-color-grey-700',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-steps-step-color',
		'value': '$cmds-g-legacy-color-green-600',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-steps-inner-left-spacing',
		'value': '24',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-steps-title-font-size',
		'value': '$cmds-g-font-size--large',
		category: categories.type,
		displayProperty: 'font-size',
	},
	{
		'id': '$cmds-steps-title-font-weight',
		'value': '$cmds-g-font-weight--medium',
		category: categories.type,
		displayProperty: 'font-weight',
	},
	{
		'id': '$cmds-steps-title-spacing-below',
		'value': '$cmds-g-space-medium',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-steps-title-inactive-color',
		'value': '$cmds-g-color-grey-700',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-steps-content-spacing-below',
		'value': '$cmds-g-space-x-large',
		category: categories.spacing,
		displayProperty: 'padding',
	},
];

module.exports = variables;