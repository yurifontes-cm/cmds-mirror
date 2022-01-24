const path = require('path');

module.exports = [
    { name: 'Icon', file: path.join(__dirname, '../src/Icon/index.tsx') },
    { name: 'MultiStateIcon', file: path.join(__dirname, '../src/MultiStateIcon/MultiStateIcon.tsx'), child: true, id: 'multi-state-icon' },
];