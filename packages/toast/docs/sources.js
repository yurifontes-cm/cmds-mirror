const path = require('path');

module.exports = [
    {name: 'Toast', file: path.join(__dirname, '../src/Toast.tsx')},
    {name: 'Toaster', file: path.join(__dirname, '../src/Toaster.tsx'), child: true, id: 'toaster'},
];

