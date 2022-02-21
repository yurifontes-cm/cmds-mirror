const path = require('path');

module.exports = [
    {name: 'SubNavigation', file: path.join(__dirname, '../src/SubNavigation.tsx')},
    {
        name: 'SubNavigationGroup',
        file: path.join(__dirname, '../src/SubNavigationGroup.tsx'),
        child: true,
        id: 'sub-navigation-group',
    },
    {
        name: 'SubNavigationItem',
        file: path.join(__dirname, '../src/SubNavigationItem.tsx'),
        child: true,
        id: 'sub-navigation-item',
    },
];
