const path = require('path');

module.exports = [
    { name: 'Tabs', file: path.join(__dirname, '../src/Tabs.tsx') },
    { name: 'Tab', file: path.join(__dirname, '../src/Tab.tsx'), child: true, id: 'tab' },
];