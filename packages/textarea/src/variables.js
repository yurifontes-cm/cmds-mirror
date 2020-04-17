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
		'id': '$cmds-textarea-padding-vertical',
		'value': '$cmds-g-spacing-small',
		category: categories.spacing,
	},
	{
		'id': '$cmds-textarea-padding-horizontal',
		'value': '$cmds-g-spacing',
		category: categories.spacing,
	},
	{
		'id': '$cmds-textarea-border-color',
		'value': '$cmds-g-color-border-primary',
		category: categories.color,
	},
	{
		'id': '$cmds-textarea-box-shadow',
		'value': 'inset 0 0 0 1px $cmds-textarea-border-color',
		category: categories.shadow,
	},
	{
		'id': '$cmds-textarea-background-color',
		'value': '$cmds-g-color-white',
		category: categories.color,
	},
	{
		'id': '$cmds-textarea-border-radius',
		'value': '$cmds-g-border-radius-small',
		category: categories.border,
	},
	{
		'id': '$cmds-textarea-text-color',
		'value': '$cmds-g-color-text',
		category: categories.color,
	},
	{
		'id': '$cmds-textarea-font-size',
		'value': '$cmds-g-font-size-small',
		category: categories.type,
	},
	{
		'id': '$cmds-textarea-focus-shadow',
		'value': '$cmds-g-form-focus-shadow',
		category: categories.shadow,
	},
	{
		'id': '$cmds-textarea-invalid-shadow',
		'value': '$cmds-g-form-invalid-shadow',
		category: categories.shadow,
	},
	{
		'id': '$cmds-textarea-invalid-focus-shadow',
		'value': '$cmds-g-form-invalid-focus-shadow',
		category: categories.shadow,
	},
];

module.exports = variables;