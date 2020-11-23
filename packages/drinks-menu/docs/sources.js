const path = require('path');

module.exports = [
    { name: 'DrinksMenu', file: path.join(__dirname, '../src/DrinksMenu.tsx') },
    { name: 'DrinksMenuPanel', file: path.join(__dirname, '../src/DrinksMenuPanel.tsx'), child: true, id: 'drinks-menu-panel' },
];