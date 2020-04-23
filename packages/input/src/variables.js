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
		'id': '$cmds-input-padding-vertical',
		'value': '$cmds-g-spacing-small',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-input-padding-horizontal',
		'value': '$cmds-g-space-small',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-input-transition',
		'value': 'box-shadow $cmds-g-transition-instant ease',
		category: categories.motion,
		displayProperty: 'transition',
	},
	{
		'id': '$cmds-input-background-color',
		'value': '$cmds-g-color-white',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-input-border-radius',
		'value': '$cmds-g-border-radius-small',
		category: categories.border,
		displayProperty: 'border-radius',
	},
	{
		'id': '$cmds-input-text-color',
		'value': '$cmds-g-color-text-primary',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-input-font-size',
		'value': '$cmds-g-form-font-size',
		category: categories.type,
		displayProperty: 'font-size',
	},
	{
		'id': '$cmds-input-line-height',
		'value': '1.5',
		category: categories.type,
		displayProperty: 'line-height',
	},
	{
		'id': '$cmds-input-min-height',
		'value': '$cmds-g-form-min-height',
		category: categories.size,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-input-box-shadow',
		'value': '$cmds-g-form-border-shadow',
		category: categories.shadow,
		displayProperty: 'box-shadow',
	},
	{
		'id': '$cmds-input-focus-shadow',
		'value': '$cmds-g-form-focus-shadow',
		category: categories.shadow,
		displayProperty: 'box-shadow',
	},
	{
		'id': '$cmds-input-invalid-shadow',
		'value': '$cmds-g-form-invalid-shadow',
		category: categories.shadow,
		displayProperty: 'box-shadow',
	},
	{
		'id': '$cmds-input-invalid-focus-shadow',
		'value': '$cmds-g-form-invalid-focus-shadow',
		category: categories.shadow,
		displayProperty: 'box-shadow',
	},
	{
		'id': '$cmds-input-icon-position-left-spacing',
		'value': '40',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-input-icon-position-right-spacing',
		'value': '$cmds-g-space-large',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-input-icon-color',
		'value': '$cmds-g-color-grey-700',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-input-icon-zindex-layer',
		'value': '$cmds-g-layer-2',
		category: categories.layer,
		displayProperty: 'z-index',
	},
	{
		'id': '$cmds-input-icon-position-offset',
		'value': '$cmds-g-space-small',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-input-connect-right-font-size',
		'value': '$cmds-g-form-font-size',
		category: categories.type,
		displayProperty: 'font-size',
	},
	{
		'id': '$cmds-input-connect-right-focus-zindex-layer',
		'value': '$cmds-g-layer-1',
		category: categories.layer,
		displayProperty: 'z-index',
	},
	{
		'id': '$cmds-input-connect-right-spacing',
		'value': '$cmds-g-form-connect-right-spacing',
		category: categories.spacing,
		displayProperty: 'padding',
	},
];

module.exports = variables;