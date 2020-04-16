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
		'id': '$cmds-toast-padding',
		'value': 'rem($cmds-g-space-base)',
	},
	{
		'id': '$cmds-toast-background-color',
		'value': '$cmds-g-color-white',
	},
	{
		'id': '$cmds-toast-border-color',
		'value': '$cmds-g-color-border-primary',
	},
	{
		'id': '$cmds-toast-border-radius',
		'value': '$cmds-g-border-radius-large',
	},
	{
		'id': '$cmds-toast-shadow',
		'value': '0 4px 8px -4px $cmds-g-color-medium-grey',
	},
	{
		'id': '$cmds-toast-max-width',
		'value': '344',
	},
	{
		'id': '$cmds-toast-status-line-border-radius',
		'value': '$cmds-g-border-radius-large',
	},
	{
		'id': '$cmds-toast-status-line-width',
		'value': '11',
	},
	{
		'id': '$cmds-toast-status-caution-background-color',
		'value': '$cmds-g-color-bg-status-warning',
	},
	{
		'id': '$cmds-toast-status-success-background-color',
		'value': '$cmds-g-legacy-color-green-600',
	},
	{
		'id': '$cmds-toast-status-error-background-color',
		'value': '$cmds-g-color-status-error',
	},
	{
		'id': '$cmds-toast-close-icon-color',
		'value': '$cmds-g-color-grey-700',
	},
	{
		'id': '$cmds-toast-close-icon-hover-color',
		'value': '$cmds-g-color-grey-500',
	},
	{
		'id': '$cmds-toast-close-icon-spacing',
		'value': '16',
	},
	{
		'id': '$cmds-toaster-zindex-layer',
		'value': '$cmds-g-layer-notification',
	},
	{
		'id': '$cmds-toaster-spacing-between',
		'value': '$cmds-g-space-base',
	},
	{
		'id': '$cmds-toaster-position-offset-size',
		'value': '24',
	},
];

module.exports = variables;