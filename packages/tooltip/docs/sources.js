const path = require('path');

module.exports = [
    {name: 'Tooltip', file: path.join(__dirname, '../src/Tooltip.tsx')},
    {name: 'TooltipPopover', file: path.join(__dirname, '../src/TooltipPopover.tsx'), child: true, id: 'tooltip-popover'},
    {name: 'TooltipControlled', file: path.join(__dirname, '../src/TooltipControlled.tsx'), child: true, id: 'tooltip-controlled'},
];
