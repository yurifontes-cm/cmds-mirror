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
		id: '$cmds-toast-text-color',
		value: '$cmds-g-color-text-primary',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-toast-heading-font-weight',
		'value': '$cmds-g-font-weight-bold',
		category: categories.type,
        displayProperty: 'font-weight',
	},
	{
		'id': '$cmds-toast-heading-spacing-below',
		'value': '$cmds-g-spacing-x-small',
		category: categories.spacing,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-toast-paragraph-spacing-below',
		'value': '$cmds-g-spacing-small',
		category: categories.spacing,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-toast-paragraph-font-size',
		'value': '$cmds-g-font-size',
		category: categories.type,
        displayProperty: 'font-size',
	},
	{
		'id': '$cmds-toast-padding',
		'value': 'rem($cmds-g-space-base)',
		category: categories.spacing,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-toast-background-color',
		'value': '$cmds-g-color-white',
		category: categories.color,
        displayProperty: 'background',
	},
	{
		'id': '$cmds-toast-border-color',
		'value': '$cmds-g-color-border-primary',
		category: categories.color,
        displayProperty: 'background',
	},
	{
		'id': '$cmds-toast-border-radius',
		'value': '$cmds-g-border-radius-large',
		category: categories.color,
        displayProperty: 'background',
	},
	{
		'id': '$cmds-toast-shadow',
		'value': '0 4px 8px -4px $cmds-g-color-medium-grey',
		category: categories.shadow,
        displayProperty: 'box-shadow',
	},
	{
		'id': '$cmds-toast-max-width',
		'value': '344',
		category: categories.size,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-toast-status-line-border-radius',
		'value': '$cmds-g-border-radius-large',
		category: categories.border,
        displayProperty: 'border-radius',
	},
	{
		'id': '$cmds-toast-status-line-width',
		'value': '11',
		category: categories.size,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-toast-status-caution-background-color',
		'value': '$cmds-g-color-bg-status-warning',
		category: categories.color,
        displayProperty: 'background',
	},
	{
		'id': '$cmds-toast-status-success-background-color',
		'value': '$cmds-g-legacy-color-green-600',
		category: categories.color,
        displayProperty: 'background',
	},
	{
		'id': '$cmds-toast-status-error-background-color',
		'value': '$cmds-g-color-status-error',
		category: categories.color,
        displayProperty: 'background',
	},
	{
		'id': '$cmds-toaster-zindex-layer',
		'value': '$cmds-g-layer-notification',
		category: categories.layer,
	},
	{
		'id': '$cmds-toaster-spacing-between',
		'value': '$cmds-g-space-base',
		category: categories.spacing,
        displayProperty: 'padding',
	},
	{
		'id': '$cmds-toaster-position-offset-size',
		'value': '24',
		category: categories.spacing,
        displayProperty: 'padding',
	},
];

module.exports = variables;