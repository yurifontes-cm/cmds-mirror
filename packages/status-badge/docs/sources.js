const path = require('path');

module.exports = [
    {name: 'StatusBadge', file: path.join(__dirname, '../src/StatusBadge.tsx')},
    {name: 'StatusBadgeData', type: 'definition', file: path.join(__dirname, '../src/StatusBadgeDataType.tsx'), id: 'status-badge-data'},
];
