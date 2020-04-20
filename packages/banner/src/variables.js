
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
		'id': '$cmds-banner-background-color',
		'value': '$cmds-g-color-white',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-banner-padding-horizontal',
		'value': '$cmds-g-spacing-x-large',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-banner-padding-vertical',
		'value': '$cmds-g-spacing-large',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-banner-border-radius',
		'value': '$cmds-g-border-radius-small',
		category: categories.border,
		displayProperty: 'border',
	},
	{
		'id': '$cmds-banner-border-color',
		'value': '$cmds-g-color-border-primary',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-banner-color-inset-width',
		'value': '11',
		category: categories.size,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-banner-appearance-success-color',
		'value': '$cmds-g-color-bg-status-success',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-banner-appearance-info-color',
		'value': '$cmds-g-color-bg-status-info',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-banner-appearance-error-color',
		'value': '$cmds-g-color-bg-status-error',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-banner-appearance-caution-color',
		'value': '$cmds-g-color-bg-status-warning',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-banner-heading-font-size',
		'value': '$cmds-g-font-size-large',
		category: categories.type,
		displayProperty: 'font-size',
	},
	{
		'id': '$cmds-banner-heading-font-weight',
		'value': '$cmds-g-font-weight-semi-bold',
		category: categories.type,
		displayProperty: 'font-weight',
	},
	{
		'id': '$cmds-banner-content-spacing-left',
		'value': '$cmds-g-spacing-large',
		category: categories.spacing,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-banner-icon-min-width',
		'value': '28',
		category: categories.size,
		displayProperty: 'padding',
	},
	{
		'id': '$cmds-banner-close-icon-color',
		'value': '$cmds-g-color-grey-700',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-banner-close-icon-hover-color',
		'value': '$cmds-g-color-grey-500',
		category: categories.color,
		displayProperty: 'background',
	},
	{
		'id': '$cmds-banner-close-icon-spacing-vertical',
		'value': '$cmds-g-space-small',
		category: categories.spacing,
		displayProperty: 'padding',

	},
	{
		'id': '$cmds-banner-close-icon-spacing-horizontal',
		'value': '20',
		category: categories.size,
		displayProperty: 'padding',
	},
];

module.exports = variables;