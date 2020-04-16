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
		'id': '$cmds-button-border-radius',
		'value': '$cmds-g-border-radius-small',
		category: categories.border,
	},
	{
		'id': '$cmds-button-small-font-size',
		'value': '$cmds-g-font-size-x-small',
		category: categories.type,
	},
	{
		'id': '$cmds-button-none-color',
		'value': '$cmds-g-color-grey-700',
		category: categories.color,
	},
	{
		'id': '$cmds-button-none-hover-color',
		'value': '$cmds-g-color-grey-900',
		category: categories.color,
	},
	{
		'id': '$cmds-button-link-destructive-color',
		'value': '$cmds-g-color-red-700',
		category: categories.color,
	},
	{
		'id': '$cmds-button-link-destructive-font-weight',
		'value': '$cmds-g-font-weight-normal',
		category: categories.type,
	},
	{
		'id': '$cmds-button-link-secondary-color',
		'value': '$cmds-g-color-grey-700',
		category: categories.color,
	},
	{
		'id': '$cmds-button-link-secondary-font-weight',
		'value': '$cmds-g-font-weight-normal',
		category: categories.type,
	},
	{
		'id': '$cmds-button-primary-foreground-color',
		'value': '$cmds-g-color-white',
		category: categories.color,
	},
	{
		'id': '$cmds-button-primary-background-color',
		'value': '$cmds-g-legacy-color-green-700',
		category: categories.color,
	},
	{
		'id': '$cmds-button-primary-background-color-hover',
		'value': '$cmds-g-legacy-color-green-400',
		category: categories.color,
	},
	{
		'id': '$cmds-button-primary-gradient-top-color',
		'value': '$cmds-g-legacy-color-green-500',
		category: categories.color,
	},
	{
		'id': '$cmds-button-primary-gradient-top-color-hover',
		'value': '$cmds-button-primary-gradient-top-color',
		category: categories.color,
	},
	{
		'id': '$cmds-button-primary-gradient-bottom-color',
		'value': '$cmds-button-primary-background-color',
		category: categories.color,
	},
	{
		'id': '$cmds-button-primary-gradient-bottom-color-hover',
		'value': '$cmds-button-primary-background-color-hover',
		category: categories.color,
	},
	{
		'id': '$cmds-button-primary-border-color',
		'value': '$cmds-button-primary-background-color',
		category: categories.border,
	},
	{
		'id': '$cmds-button-primary-border-bottom-color',
		'value': '$cmds-g-legacy-color-green-900',
		category: categories.border,
	},
	{
		'id': '$cmds-button-primary-box-shadow-color',
		'value': '$cmds-button-primary-background-color-hover',
		category: categories.shadow,
	},
	{
		'id': '$cmds-button-primary-box-shadow-color-active',
		'value': '$cmds-g-color-black',
		category: categories.shadow,
	},
	{
		'id': '$cmds-button-primary-text-shadow-color',
		'value': '$cmds-g-legacy-color-green-800',
		category: categories.shadow,
	},
	{
		'id': '$cmds-button-secondary-foreground-color',
		'value': '$cmds-g-color-grey-900',
		category: categories.color,
	},
	{
		'id': '$cmds-button-secondary-background-color',
		'value': '$cmds-g-color-white',
		category: categories.color,
	},
	{
		'id': '$cmds-button-secondary-background-hover-color',
		'value': '$cmds-g-color-grey-50',
		category: categories.color,
	},
	{
		'id': '$cmds-button-secondary-background-focus-color',
		'value': '$cmds-g-color-grey-200',
		category: categories.color,
	},
	{
		'id': '$cmds-button-secondary-gradient-top-color',
		'value': '$cmds-button-secondary-background-color',
		category: categories.color,
	},
	{
		'id': '$cmds-button-secondary-gradient-bottom-color',
		'value': '$cmds-g-color-grey-100',
		category: categories.color,
	},
	{
		'id': '$cmds-button-secondary-border-color',
		'value': '$cmds-g-color-grey-300',
		category: categories.border,
	},
	{
		'id': '$cmds-button-secondary-box-shadow-color',
		'value': '$cmds-g-color-white',
		category: categories.shadow,
	},
	{
		'id': '$cmds-button-danger-foreground-color',
		'value': '$cmds-g-color-white',
		category: categories.color,
	},
	{
		'id': '$cmds-button-danger-background-color',
		'value': '$cmds-g-color-red-700',
		category: categories.color,
	},
	{
		'id': '$cmds-button-danger-background-color-hover',
		'value': '$cmds-g-color-red-400',
		category: categories.color,
	},
	{
		'id': '$cmds-button-danger-gradient-top-color',
		'value': '$cmds-g-color-red-500',
		category: categories.color,
	},
	{
		'id': '$cmds-button-danger-gradient-top-color-hover',
		'value': '$cmds-button-danger-gradient-top-color',
		category: categories.color,
	},
	{
		'id': '$cmds-button-danger-gradient-bottom-color',
		'value': '$cmds-button-danger-background-color',
		category: categories.color,
	},
	{
		'id': '$cmds-button-link-foreground-color',
		'value': '$cmds-g-color-blue-600',
		category: categories.color,
	},
	{
		'id': '$cmds-button-link-focus-color',
		'value': '$cmds-g-color-grey-900',
		category: categories.color,
	},
	{
		'id': '$cmds-button-danger-gradient-bottom-color-hover',
		'value': '$cmds-button-danger-background-color-hover',
		category: categories.color,
	},
	{
		'id': '$cmds-button-danger-border-color',
		'value': '$cmds-button-danger-background-color',
		category: categories.border,
	},
	{
		'id': '$cmds-button-danger-border-bottom-color',
		'value': '$cmds-g-color-red-900',
		category: categories.border,

	},
	{
		'id': '$cmds-button-danger-box-shadow-color',
		'value': '$cmds-button-danger-background-color-hover',
		category: categories.shadow,
	},
	{
		'id': '$cmds-button-danger-text-shadow-color',
		'value': '$cmds-g-color-red-800',
		category: categories.shadow,
	},
	{
		'id': '$cmds-button-disabled-foreground-color',
		'value': '$cmds-g-color-disabled',
		category: categories.color,
	},
	{
		'id': '$cmds-button-disabled-background-color',
		'value': '$cmds-g-color-grey-100',
		category: categories.color,
	},
	{
		'id': '$cmds-button-disabled-box-shadow-color',
		'value': '$cmds-g-color-white',
		category: categories.shadow,
	},
	{
		'id': '$cmds-button-disabled-box-shadow-color-inset',
		'value': '$cmds-button-disabled-foreground-color',
		category: categories.shadow,
	},
	{
		'id': '$cmds-button-disabled-text-shadow-color',
		'value': '$cmds-button-disabled-box-shadow-color',
		category: categories.shadow,
	},
	{
		'id': '$cmds-button-padding-ends',
		'value': '$cmds-g-spacing-small',
		category: categories.spacing,
	},
	{
		'id': '$cmds-button-padding-sides',
		'value': '$cmds-g-spacing-large',
		category: categories.spacing,
	},
	{
		'id': '$cmds-button-small-padding-ends',
		'value': '$cmds-g-spacing-x-small',
		category: categories.spacing,
	},
	{
		'id': '$cmds-button-small-padding-sides',
		'value': '$cmds-g-spacing-small',
		category: categories.spacing,
	},
	{
		'id': '$cmds-button-box-shadow-props',
		'value': '0 1px 0 0',
		category: categories.shadow,
	},
	{
		'id': '$cmds-button-text-shadow-props',
		'value': '0 1px 1px',
		category: categories.shadow,
	},
	{
		'id': '$cmds-button-text-shadow-props-active',
		'value': '0 -1px 1px',
		category: categories.shadow,
	},
	{
		'id': '$cmds-button-transform-pressed',
		'value': 'translateY(rem(1))',
		category: categories.size,
	},
	{
		'id': '$cmds-button-icon-left-margin',
		'value': '$cmds-button-padding-ends',
		category: categories.spacing,
	},
	{
		'id': '$cmds-button-icon-dimensions',
		'value': '16',
		category: categories.size,
	},
	{
		'id': '$cmds-button-icon-margin',
		'value': '12',
		category: categories.spacing,
	},
	{
		'id': '$cmds-button-transition',
		'value': '0.1s',
		category: categories.motion,
	},
];

module.exports = variables;