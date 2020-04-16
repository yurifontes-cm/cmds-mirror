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
		'id': '$cmds-overflow-menu-icon-padding',
		'value': 'calc(rem($cmds-g-space-tiny) - 1px)',
	},
	{
		'id': '$cmds-overflow-menu-border-radius',
		'value': '$cmds-g-border-radius-small',
	},
	{
		'id': '$cmds-overflow-menu-active-background-color',
		'value': 'rgba($cmds-g-color-blue-600, 0.25)',
	},
	{
		'id': '$cmds-overflow-menu-trigger-color',
		'value': '$cmds-g-color-text-primary',
	},
	{
		'id': '$cmds-overflow-menu-trigger-hover-focus-border-color',
		'value': '$cmds-g-color-grey-300',
	},
	{
		'id': '$cmds-overflow-menu-inner-zindex-layer',
		'value': '$cmds-g-layer-context-menu',
	},
	{
		'id': '$cmds-overflow-menu-box-background-color',
		'value': '$cmds-g-color-white',
	},
	{
		'id': '$cmds-overflow-menu-box-border-color',
		'value': '$cmds-g-color-border-primary',
	},
	{
		'id': '$cmds-overflow-menu-box-border-radius',
		'value': '$cmds-g-border-radius-large',
	},
	{
		'id': '$cmds-overflow-menu-box-shadow',
		'value': '0 2px 4px 0 rgba($cmds-g-color-grey-900, 0.2)',
	},
	{
		'id': '$cmds-overflow-menu-box-text-color',
		'value': '$cmds-g-color-grey-900',
	},
	{
		'id': '$cmds-overflow-menu-box-font-size',
		'value': '$cmds-g-font-size',
	},
	{
		'id': '$cmds-overflow-menu-box-min-width',
		'value': '255',
	},
	{
		'id': '$cmds-overflow-menu-box-vertical-spacing',
		'value': '$cmds-g-space-tiny',
	},
	{
		'id': '$cmds-overflow-menu-item-vertical-padding',
		'value': '12',
	},
];

module.exports = variables;