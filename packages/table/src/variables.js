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
		'id': '$cmds-tr-favorite-icon-dimensions',
		'value': '40',
		category: categories.size,
	},
	{
		'id': '$cmds-td-height',
		'value': '80',
		category: categories.size,
	},
	{
		'id': '$cmds-th-sticky-base-height',
		'value': '76',
		category: categories.size,
	},
	{
		'id': '$cmds-th-sticky-base-compact-height',
		'value': '66',
		category: categories.size,
	},
	{
		'id': '$cmds-table-sticky-th-border-color',
		'value': '$cmds-g-color-grey-300',
		category: categories.color,
	},
	{
		'id': '$cmds-table-sticky-th-inner-width',
		'value': '64',
		category: categories.size,
	},
	{
		'id': '$cmds-table-tr-hover-anchor-color',
		'value': '$cmds-g-color-blue-600',
		category: categories.color,
	},
	{
		'id': '$cmds-table-tr-hover-overflow-menu-border-color',
		'value': '$cmds-g-color-grey-300',
		category: categories.border,
	},
	{
		'id': '$cmds-table-data-th-td-left-spacing',
		'value': '$cmds-g-space-base',
		category: categories.spacing,
	},
	{
		'id': '$cmds-table-data-td-actions-left-spacing',
		'value': '$cmds-g-space-base',
		category: categories.spacing,
	},
	{
		'id': '$cmds-table-data-td-actions-width',
		'value': '72',
		category: categories.size,
	},
	{
		'id': '$cmds-table-data-selected-td-background-color',
		'value': 'rgba($cmds-g-color-light-grey, 0.5)',
		category: categories.color,
	},
	{
		'id': '$cmds-table-data-td-active-background-color',
		'value': 'rgba($cmds-g-color-light-grey, 0.5)',
		category: categories.color,
	},
	{
		'id': '$cmds-table-tr-selectable-td-vertical-spacing',
		'value': '13',
		category: categories.spacing,
	},
	{
		'id': '$cmds-table-tr-selectable-choice-checked-shadow',
		'value': 'rgba(240, 240, 240, 0.5) 0 0 0 6px',
		category: categories.shadow,
	},
	{
		'id': '$cmds-table-tr-favourite-hover-background-color',
		'value': 'rgba($cmds-g-color-grey-200, 0.6)',
		category: categories.color,
	},
	{
		'id': '$cmds-table-tr-favourite-focus-background-color',
		'value': 'rgba($cmds-g-color-blue-500, 0.16)',
		category: categories.color,
	},
	{
		'id': '$cmds-table-tr-favourite-border-radius',
		'value': '$cmds-g-border-radius-small',
		category: categories.border,
	},
	{
		'id': '$cmds-table-tr-favourite-color',
		'value': '$cmds-g-color-medium-grey',
		category: categories.color,
	},
	{
		'id': '$cmds-table-tr-favourite-input-zindex-layer',
		'value': '1',
		category: categories.layer,
	},
	{
		'id': '$cmds-table-tr-favourite-height',
		'value': '$cmds-td-height',
		category: categories.size,
	},
	{
		'id': '$cmds-table-tr-favourite-vertical-spacing',
		'value': '$cmds-g-space-small',
		category: categories.spacing,
	},
	{
		'id': '$cmds-table-tr-favourite-right-spacing',
		'value': '$cmds-g-space-tiny',
		category: categories.spacing,
	},
	{
		'id': '$cmds-table-choice-input-size',
		'value': '24',
		category: categories.size,
	},
	{
		'id': '$cmds-table-choice-border-radius',
		'value': '$cmds-g-border-radius-small',
		category: categories.border,
	},
	{
		'id': '$cmds-table-choice-border-width',
		'value': '2',
		category: categories.border,
	},
	{
		'id': '$cmds-table-choice-inner-border-width',
		'value': '3',
		category: categories.border,
	},
	{
		'id': '$cmds-table-choice-inner-height',
		'value': '8',
		category: categories.size,
	},
	{
		'id': '$cmds-table-choice-inner-width',
		'value': '16',
		category: categories.size,
	},
	{
		'id': '$cmds-table-th-text-color',
		'value': '$cmds-g-color-grey-700',
		category: categories.color,
	},
	{
		'id': '$cmds-table-th-font-size',
		'value': '$cmds-g-font-size--small',
		category: categories.type,
	},
	{
		'id': '$cmds-table-th-font-weight',
		'value': 'normal',
		category: categories.type,
	},
	{
		'id': '$cmds-table-th-vertical-align',
		'value': 'top',
		category: 'none',
	},
	{
		'id': '$cmds-table-th-left-spacing',
		'value': '$cmds-g-spacing-2x-large',
		category: categories.spacing,
	},
	{
		'id': '$cmds-table-td-border-color',
		'value': '$cmds-g-color-grey-300',
		category: categories.border,

	},
	{
		'id': '$cmds-table-td-text-color',
		'value': '$cmds-g-color-grey-900',
		category: categories.color,
	},
	{
		'id': '$cmds-table-td-font-size',
		'value': '$cmds-g-font-size',
		category: categories.type,
	},
	{
		'id': '$cmds-table-td-line-height',
		'value': '1.5',
		category: categories.type,
	},
	{
		'id': '$cmds-table-td-vertical-spacing',
		'value': '$cmds-g-space-base',
		category: categories.spacing,
	},
	{
		'id': '$cmds-table-density-compact-td-vertical-spacing',
		'value': '$cmds-g-space-small',
		category: categories.spacing,
	},
	{
		'id': '$cmds-table-td-left-spacing',
		'value': '$cmds-g-spacing-2x-large',
		category: categories.spacing,
	},
];

module.exports = variables;