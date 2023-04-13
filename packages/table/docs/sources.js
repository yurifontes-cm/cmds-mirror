const path = require('path');

module.exports = [
    {name: 'Table', file: path.join(__dirname, '../src/Table.tsx')},
    {name: 'TableHeader', file: path.join(__dirname, '../src/TableHeader.tsx'), child: true, id: 'table-header'},
    {name: 'Tr', file: path.join(__dirname, '../src/Tr.tsx'), child: true, id: 'tr'},
    {name: 'Th', file: path.join(__dirname, '../src/Th.tsx'), child: true, id: 'th'},
    {name: 'Td', file: path.join(__dirname, '../src/Td.tsx'), child: true, id: 'td'},
    {name: 'RowActionsData', type: 'definition', file: path.join(__dirname, '../src/RowActionsDataType.tsx'), id: 'row-actions-data'},
];
