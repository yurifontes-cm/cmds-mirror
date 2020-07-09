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
		'id': '$cmds-select-line-height',
		'value': '1.5',
		category: categories.type,
        displayProperty: 'line-height',
	},
	{
		'id': '$cmds-select-control-background-color',
		'value': '$cmds-g-color-white',
		category: categories.color,
        displayProperty: 'background',
	},
	{
		'id': '$cmds-select-control-border-radius',
		'value': '$cmds-g-border-radius-small',
		category: categories.border,
		displayProperty: 'border-radius',
	},
	{
		'id': '$cmds-select-control-border-color',
		'value': '$cmds-g-color-border-primary',
		category: categories.border,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-select-control-text-color',
		'value': '$cmds-g-color-text',
		category: categories.border,
        displayProperty: 'background',
	},
	{
		'id': '$cmds-select-control-font-size',
		'value': '$cmds-g-font-size-small',
		category: categories.type,
        displayProperty: 'font-size',
	},
	{
		'id': '$cmds-select-control-min-height',
		'value': '$cmds-g-form-min-height',
		category: categories.size,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-select-control-spacing-bottom',
		'value': '$cmds-g-spacing-small',
		category: categories.spacing,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-select-control-spacing-left',
		'value': '$cmds-g-spacing',
		category: categories.spacing,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-select-control-spacing-right',
		'value': '$cmds-g-spacing-2x-large',
		category: categories.spacing,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-select-control-spacing-top',
		'value': '$cmds-g-spacing-small',
		category: categories.spacing,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-select-control-focus-shadow',
		'value': '$cmds-g-form-focus-shadow',
		category: categories.shadow,
        displayProperty: 'box-shadow',
	},
	{
		'id': '$cmds-select-control-invalid-shadow',
		'value': '$cmds-g-form-invalid-shadow',
		category: categories.shadow,
        displayProperty: 'box-shadow',
	},
	{
		'id': '$cmds-select-control-invalid-focus-shadow',
		'value': '$cmds-g-form-invalid-focus-shadow',
		category: categories.shadow,
        displayProperty: 'box-shadow',
	},
	{
		'id': '$cmds-select-caret-color',
		'value': '$cmds-g-color-grey-700',
		category: categories.border,
        displayProperty: 'background',
	},
	{
		'id': '$cmds-select-caret-spacing-right',
		'value': '$cmds-g-spacing',
		category: categories.spacing,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-select-connect-right-spacing',
		'value': '$cmds-g-form-connect-right-spacing',
		category: categories.spacing,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-select-theme-envelope-bridge-label-font-size',
		'value': '$cmds-g-font-size',
		category: categories.type,
        displayProperty: 'font-size',
	},
	{
		'id': '$cmds-select-theme-envelope-bridge-label-spacing-below',
		'value': '$cmds-g-space-small',
		category: categories.spacing,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-select-theme-envelope-bridge-control-font-size',
		'value': '$cmds-g-font-size',
		category: categories.type,
        displayProperty: 'font-size',
	},
];

module.exports = variables;