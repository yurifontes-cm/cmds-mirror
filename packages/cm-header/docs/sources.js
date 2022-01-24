const path = require('path');

module.exports = [
    {name: 'CmHeader', file: path.join(__dirname, '../src/CmHeader.tsx')},
    {name: 'ActivePage', type: 'definition', file: path.join(__dirname, '../src/ActivePageType.tsx'), id: 'active-page'},
];
