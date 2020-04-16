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
	},
	{
		'id': '$cmds-textarea-padding-horizontal',
		'value': '$cmds-g-spacing',
	},
	{
		'id': '$cmds-textarea-border-color',
		'value': '$cmds-g-color-border-primary',
	},
	{
		'id': '$cmds-textarea-box-shadow',
		'value': 'inset 0 0 0 1px $cmds-textarea-border-color',
	},
	{
		'id': '$cmds-textarea-background-color',
		'value': '$cmds-g-color-white',
	},
	{
		'id': '$cmds-textarea-border-radius',
		'value': '$cmds-g-border-radius-small',
	},
	{
		'id': '$cmds-textarea-text-color',
		'value': '$cmds-g-color-text',
	},
	{
		'id': '$cmds-textarea-font-size',
		'value': '$cmds-g-font-size-small',
	},
	{
		'id': '$cmds-textarea-focus-shadow',
		'value': '$cmds-g-form-focus-shadow',
	},
	{
		'id': '$cmds-textarea-invalid-shadow',
		'value': '$cmds-g-form-invalid-shadow',
	},
	{
		'id': '$cmds-textarea-invalid-focus-shadow',
		'value': '$cmds-g-form-invalid-focus-shadow',
	},
];

module.exports = variables;