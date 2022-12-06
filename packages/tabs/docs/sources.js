const path = require('path');

module.exports = [
    {name: 'Tabs', file: path.join(__dirname, '../src/Tabs.tsx')},
    {name: 'Tab', file: path.join(__dirname, '../src/Tab.tsx'), child: true, id: 'tab'},
    {name: 'TabFilters', file: path.join(__dirname, '../src/TabFilters.tsx'), child: true, id: 'tab-filters'},
    {
        name: 'TabFilterItem',
        type: 'definition',
        file: path.join(__dirname, '../src/TabFilterItemDataType.tsx'),
        id: 'tab-filter-item',
    },
];
