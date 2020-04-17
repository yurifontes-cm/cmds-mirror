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
		'id': '$cmds-typeahead-border-color',
		'value': '$cmds-g-color-border-primary',
		category: categories.border,
	},
	{
		'id': '$cmds-typeahead-box-shadow',
		'value': 'inset 0 2px 0 0 rgba($cmds-g-color-grey-700, 0.1), inset 0 0 0 1px $cmds-typeahead-border-color, 0 1px 0 0 $cmds-g-color-white',
		category: categories.shadow,
	},
	{
		'id': '$cmds-typeahead-transition',
		'value': 'box-shadow $cmds-g-transition-instant ease',
		category: categories.motion,
	},
	{
		'id': '$cmds-typeahead-border-radius',
		'value': '$cmds-g-border-radius-small',
		category: categories.border,
	},
	{
		'id': '$cmds-typeahead-text-color',
		'value': '$cmds-g-color-text',
		category: categories.color,
	},
	{
		'id': '$cmds-typeahead-control-background-color',
		'value': '$cmds-g-color-white',
		category: categories.color,
	},
	{
		'id': '$cmds-typeahead-control-font-size',
		'value': '$cmds-g-font-size-small',
		category: categories.type,
	},
	{
		'id': '$cmds-typeahead-control-line-height',
		'value': '1.5',
		category: categories.type,
	},
	{
		'id': '$cmds-typeahead-control-min-height',
		'value': '$cmds-g-form-min-height',
		category: categories.size,
	},
	{
		'id': '$cmds-typeahead-control-separator-color',
		'value': '$cmds-g-color-border-primary',
		category: categories.border,
	},
	{
		'id': '$cmds-opacity-disabled',
		'value': '0.6',
		category: 'none',
	},
	{
		'id': '$cmds-typeahead-value-container-horizontal-spacing',
		'value': '$cmds-g-space-small',
		category: categories.spacing,
	},
	{
		'id': '$cmds-typeahead-menu-shadow',
		'value': 'inset 0 2px 0 0 $cmds-g-color-white, 0 0 0 1px $cmds-g-color-grey-300, 0 3px 0 0 rgba($cmds-g-color-grey-700, 0.1)',
		category: categories.shadow,
	},
	{
		'id': '$cmds-typeahead-menu-background-color',
		'value': '$cmds-g-color-white',
		category: categories.color,
	},
	{
		'id': '$cmds-typeahead-menu-border-radius',
		'value': '$cmds-g-border-radius-small',
		category: categories.border,
	},
	{
		'id': '$cmds-typeahead-menu-font-size',
		'value': '$cmds-g-font-size-small',
		category: categories.type,
	},
	{
		'id': '$cmds-typeahead-menu-inside-spacing',
		'value': '$cmds-g-space-tiny',
		category: categories.spacing,
	},
	{
		'id': '$cmds-typeahead-hover-focus-border-color',
		'value': '$cmds-g-color-blue-500',
		category: categories.border,
	},
	{
		'id': '$cmds-typeahead-hover-focus-glow-color',
		'value': 'rgba($cmds-g-color-blue-500, 0.25)',
		category: categories.shadow,
	},
	{
		'id': '$cmds-typeahead-control-hover-shadow',
		'value': 'inset 0 0 0 0 rgba($cmds-g-color-white, 0), inset 0 0 0 1px $cmds-typeahead-hover-focus-border-color, 0 0 0 2px $cmds-typeahead-hover-focus-glow-color',
		category: categories.shadow,
	},
	{
		'id': '$cmds-typeahead-control-focus-shadow',
		'value': 'inset 0 0 0 0 rgba($cmds-g-color-white, 0), inset 0 0 0 1px $cmds-typeahead-hover-focus-border-color, 0 0 0 2px rgba$cmds-typeahead-hover-focus-glow-color',
		category: categories.shadow,
	},
	{
		'id': '$cmds-typeahead-invalid-border-color',
		'value': '$cmds-g-color-status-error',
		category: categories.border,
	},
	{
		'id': '$cmds-typeahead-invalid-glow-color',
		'value': '$cmds-g-color-red-500',
		category: categories.shadow,
	},
	{
		'id': '$cmds-typeahead-invalid-control-shadow',
		'value': '0 0 0 1px $cmds-typeahead-invalid-border-color, 0 0 4px 0 $cmds-typeahead-invalid-glow-color, 0 0 2px -2px $cmds-typeahead-invalid-glow-color',
		category: categories.shadow,
	},
	{
		'id': '$cmds-typeahead-invalid-control-focused-shadow',
		'value': '0 0 0 1px $cmds-typeahead-invalid-border-color, 0 0 4px 0 $cmds-typeahead-invalid-glow-color, 0 0 11px -2px $cmds-typeahead-invalid-glow-color',
		category: categories.shadow,
	},
	{
		'id': '$cmds-typeahead-select-invalid-control-shadow',
		'value': '0 0 0 1px $cmds-typeahead-invalid-border-color, 0 0 4px 0 $cmds-typeahead-invalid-glow-color, 0 0 2px -2px $cmds-typeahead-invalid-glow-color',
		category: categories.shadow,
	},
	{
		'id': '$cmds-typeahead-select-invalid-control-focus-shadow',
		'value': '0 0 0 1px $cmds-typeahead-invalid-border-color, 0 0 4px 0 $cmds-typeahead-invalid-glow-color, 0 0 11px -2px $cmds-typeahead-invalid-glow-color',
		category: categories.shadow,
	},
	{
		'id': '$cmds-typeahead-connect-right-spacing',
		'value': '$cmds-g-space-tiny',
		category: categories.spacing,
	},
];

module.exports = variables;