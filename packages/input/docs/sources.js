const path = require('path');

module.exports = [
    { name: 'Input', file: path.join(__dirname, '../src/Input.tsx')},
    { name: 'SearchInput', file: path.join(__dirname, '../src/SearchInput.tsx'), child: true, id: 'search-input' },
];
