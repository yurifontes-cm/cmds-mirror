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
        'id': '$cmds-drinks-menu-overlay-background',
        'value': 'rgba(0, 0, 0, 0.6)',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-drinks-menu-overlay-layer',
        'value': '8',
        category: categories.layer,
        displayProperty: 'z-index',
    },
    {
        'id': '$cmds-drinks-menu-panel-shadow',
        'value': '0 2px 8px rgba(17, 19, 36, 0.18)',
        category: categories.shadow,
        displayProperty: 'box-shadow',
    },
    {
        'id': '$cmds-drinks-menu-panel-layer',
        'value': '9',
        category: categories.layer,
        displayProperty: 'z-index',
    },
    {
        'id': '$cmds-drinks-menu-panel-header-border-color',
        'value': '$cmds-g-color-border-primary-light',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-drinks-menu-panel-header-height',
        'value': '80',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        'id': '$cmds-drinks-menu-panel-width',
        'value': '480',
        category: categories.size,
        displayProperty: 'padding',
    },
    {
        'id': '$cmds-drinks-menu-panel-button-color',
        'value': '$cmds-g-color-text-primary',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-drinks-menu-panel-button-background-color-hover',
        'value': '$cmds-g-color-bg-light',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-drinks-menu-panel-button-color-hover',
        'value': '$cmds-g-color-almost-black',
        category: categories.color,
        displayProperty: 'background',
    },
    {
        'id': '$cmds-drinks-menu-panel-button-background-color-focus',
        'value': '$cmds-g-color-bg-medium',
        category: categories.color,
        displayProperty: 'background',
    },
];

module.exports = variables;