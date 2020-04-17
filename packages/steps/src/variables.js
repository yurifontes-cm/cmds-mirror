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
	},
	{
		'id': '$cmds-steps-border-color',
		'value': '$cmds-g-color-border-primary',
		category: categories.border,
	},
	{
		'id': '$cmds-steps-inactive-color',
		'value': '$cmds-g-color-grey-700',
		category: categories.color,
	},
	{
		'id': '$cmds-steps-step-color',
		'value': '$cmds-g-legacy-color-green-600',
		category: categories.color,
	},
	{
		'id': '$cmds-steps-inner-left-spacing',
		'value': '24',
		category: categories.spacing,
	},
	{
		'id': '$cmds-steps-title-font-size',
		'value': '$cmds-g-font-size--large',
		category: categories.type,
	},
	{
		'id': '$cmds-steps-title-font-weight',
		'value': '$cmds-g-font-weight--medium',
		category: categories.type,
	},
	{
		'id': '$cmds-steps-title-spacing-below',
		'value': '$cmds-g-space-medium',
		category: categories.spacing,
	},
	{
		'id': '$cmds-steps-title-inactive-color',
		'value': '$cmds-g-color-grey-700',
		category: categories.color,
	},
	{
		'id': '$cmds-steps-content-spacing-below',
		'value': '$cmds-g-space-x-large',
		category: categories.spacing,
	},
];

module.exports = variables;