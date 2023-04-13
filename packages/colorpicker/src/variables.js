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
		'id': '$cmds-colorpicker-width',
		'value': '320',
		category: categories.size,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-colorpicker-spacing',
		'value': '20',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-colorpicker-output-gutter',
		'value': '8',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-colorpicker-internal-spacing',
		'value': '10',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-colorpicker-background',
		'value': '$cmds-g-color-white',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-colorpicker-border-radius',
		'value': '0.25em',
		category: categories.border,
		displayProperty: 'border-radius',
	},
	{
		'id': '$cmds-colorpicker-border-color',
		'value': 'rgba(0, 0, 0, 0.2)',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-colorpicker-shadow',
		'value': '0 2px 3px rgba(0, 0, 0, 0.1)',
		category: categories.shadow,
		displayProperty: 'box-shadow',
	},
	{
		'id': '$cmds-colorpicker-zindex-layer',
		'value': '10',
		category: categories.layer,
		displayProperty: 'z-index',
	},
	{
		'id': '$cmds-colorpicker-inner-border-color',
		'value': '$cmds-g-color-border-primary',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-colorpicker-inner-border-radius',
		'value': '$cmds-g-border-radius-small',
		category: categories.border,
		displayProperty: 'border-radius',
	},
	{
		'id': '$cmds-colorpicker-inner-focus-within-shadow',
		'value': 'inset 0 0 0 0 transparent, inset 0 0 0 1px $cmds-g-color-blue, 0 0 0 2px rgba($cmds-g-color-periwinkle, 0.25)',
		category: categories.shadow,
		displayProperty: 'box-shadow',
	},
	{
		'id': '$cmds-colorpicker-preview-text-color',
		'value': '$cmds-g-color-text-primary',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-colorpicker-preview-text-width',
		'value': '84',
		category: categories.size,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-colorpicker-output-border-color',
		'value': '$cmds-g-color-light-grey',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-colorpicker-output-border-radius',
		'value': '$cmds-g-border-radius-small',
		category: categories.border,
		displayProperty: 'border-radius',
	},
	{
		'id': '$cmds-colorpicker-output-size',
		'value': '32',
		category: categories.size,
		displayProperty: 'padding',
	},
];

module.exports = variables;