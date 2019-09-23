const path = require('path');

module.exports = [
    { name: 'OverflowMenu', file: path.join(__dirname, '../src/OverflowMenu.tsx') },
    { name: 'Item', file: path.join(__dirname, '../src/Item.tsx'), child: true, id: 'item' },
];