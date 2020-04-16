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
		"id": "$cmds-datepicker-width",
		"value": "rem(328)",
		category: categories.size,
	},
	{
		"id": "$cmds-datepicker-icon-clear-size",
		"value": "14",
		category: categories.size,
	},
	{
		"id": "$cmds-datepicker-calendar-background",
		"value": "$cmds-g-color-white",
		category: categories.color,
	},
	{
		"id": "$cmds-datepicker-calendar-background",
		"value": "$cmds-g-color-medium-grey",
		category: categories.color,
	},
	{
		"id": "$cmds-datepicker-calendar-border-radius",
		"value": "$cmds-g-border-radius-small",
		category: categories.border,
	},
	{
		"id": "$cmds-datepicker-calendar-shadow",
		"value": "0 7px 10px 4px rgba(67, 77, 93, 0.2)",
		category: categories.shadow,
	},
	{
		"id": "$cmds-datepicker-calendar-min-height",
		"value": "276",
		category: categories.size,
	},
	{
		"id": "$cmds-datepicker-calendar-top-offset",
		"value": "10",
		category: categories.spacing,
	},
	{
		"id": "$cmds-datepicker-calendar-inside-spacing",
		"value": "20",
		category: categories.spacing,
	},
	{
		"id": "$cmds-datepicker-calendar-zindex-layer",
		"value": "$cmds-g-layer-7",
		category: categories.layer,
	},
	{
		"id": "$cmds-datepicker-weekday-color",
		"value": "$cmds-g-color-grey",
		category: categories.color,
	},
	{
		"id": "$cmds-datepicker-weekday-font-weight",
		"value": "400",
		category: categories.type,
	},
	{
		"id": "$cmds-datepicker-weekday-inside-spacing",
		"value": "10",
		category: categories.spacing,
	},
	{
		"id": "$cmds-datepicker-day-button-size",
		"value": "40",
		category: categories.size,
	},
	{
		"id": "$cmds-datepicker-day-button-hover-border-color",
		"value": "rgba($cmds-g-color-grey, 0.5)",
		category: categories.border,
	},
	{
		"id": "$cmds-datepicker-day-button-border-radius",
		"value": "4",
		category: categories.border,
	},
	{
		"id": "$cmds-datepicker-day-button-current-background-color",
		"value": "rgba($cmds-g-color-blue-600, 0.5)",
		category: categories.spacing,
	},
	{
		"id": "$cmds-datepicker-day-button-color",
		"value": "$cmds-g-color-black",
		category: categories.color,
	},
	{
		"id": "$cmds-datepicker-day-button-selected-background-color",
		"value": "rgba($cmds-g-color-blue-600, 0.25)",
		category: categories.color,
	},
	{
		"id": "$cmds-datepicker-theme-envelope-day-button-background-color",
		"value": "rgba($cmds-g-color-purple, 0.6)",
		category: categories.color,
	}
];
    
module.exports = variables;