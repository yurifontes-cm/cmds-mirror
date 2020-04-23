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
		'id': '$cmds-form-hint-text-color',
		'value': '$cmds-g-color-text-secondary-medium',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-form-hint-font-size',
		'value': '$cmds-g-font-size-2x-small',
		category: categories.type,
		displayProperty: 'font-size',
	},
	{
		'id': '$cmds-form-hint-font-style',
		'value': 'italic',
		category: categories.type,
		displayProperty: 'font-style',
	},
	{
		'id': '$cmds-form-hint-spacing-above',
		'value': '$cmds-g-spacing-2x-small',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-form-hint-invalid-text-color',
		'value': '$cmds-g-color-form-validation-error',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-form-hint-invalid-font-style',
		'value': 'normal',
		category: categories.type,
		displayProperty: 'font-style',
	},
];

module.exports = variables;