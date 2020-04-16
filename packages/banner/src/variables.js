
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
	},
	{
		'id': '$cmds-banner-padding-horizontal',
		'value': '$cmds-g-spacing-x-large',
		category: categories.spacing,
	},
	{
		'id': '$cmds-banner-padding-vertical',
		'value': '$cmds-g-spacing-large',
		category: categories.spacing,
	},
	{
		'id': '$cmds-banner-border-radius',
		'value': '$cmds-g-border-radius-small',
		category: categories.border,
	},
	{
		'id': '$cmds-banner-border-color',
		'value': '$cmds-g-color-border-primary',
		category: categories.color,
	},
	{
		'id': '$cmds-banner-color-inset-width',
		'value': '11',
		category: categories.size,
	},
	{
		'id': '$cmds-banner-appearance-success-color',
		'value': '$cmds-g-color-bg-status-success',
		category: categories.color,
	},
	{
		'id': '$cmds-banner-appearance-info-color',
		'value': '$cmds-g-color-bg-status-info',
		category: categories.color,
	},
	{
		'id': '$cmds-banner-appearance-error-color',
		'value': '$cmds-g-color-bg-status-error',
		category: categories.color,
	},
	{
		'id': '$cmds-banner-appearance-caution-color',
		'value': '$cmds-g-color-bg-status-warning',
		category: categories.color,
	},
	{
		'id': '$cmds-banner-heading-font-size',
		'value': '$cmds-g-font-size-large',
		category: categories.type,
	},
	{
		'id': '$cmds-banner-heading-font-weight',
		'value': '$cmds-g-font-weight-semi-bold',
		category: categories.type,
	},
	{
		'id': '$cmds-banner-content-spacing-left',
		'value': '$cmds-g-spacing-large',
		category: categories.spacing,
	},
	{
		'id': '$cmds-banner-icon-min-width',
		'value': '28',
		category: categories.size,
	},
	{
		'id': '$cmds-banner-close-icon-color',
		'value': '$cmds-g-color-grey-700',
		category: categories.color,
	},
	{
		'id': '$cmds-banner-close-icon-hover-color',
		'value': '$cmds-g-color-grey-500',
		category: categories.color,
	},
	{
		'id': '$cmds-banner-close-icon-spacing-vertical',
		'value': '$cmds-g-space-small',
		category: categories.spacing,

	},
	{
		'id': '$cmds-banner-close-icon-spacing-horizontal',
		'value': '20',
		category: categories.size,
	},
];

module.exports = variables;