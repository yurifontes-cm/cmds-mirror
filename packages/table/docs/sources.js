const path = require('path');

module.exports = [
    { name: 'Table', file: path.join(__dirname, '../src/Table.tsx') },
    { name: 'Th', file: path.join(__dirname, '../src/Th.tsx'), child: true, id: 'th' },
    { name: 'Td', file: path.join(__dirname, '../src/Td.tsx'), child: true, id: 'td' },
];
