const path = require('path');

module.exports = [
    { name: 'Button', file: path.join(__dirname, '../src/Button.tsx')},
    { name: 'IconButton', file: path.join(__dirname, '../src/IconButton.tsx'), child: true, id: 'icon-button' },
];
