const path = require('path');

module.exports = [
    { name: 'OverflowMenu', file: path.join(__dirname, '../src/OverflowMenu.tsx') },
    { name: 'OverflowMenuItem', file: path.join(__dirname, '../src/OverflowMenuItem.tsx'), child: true, id: 'overflow-menu-item' },
];