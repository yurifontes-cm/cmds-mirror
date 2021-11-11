const path = require('path');

module.exports = [
    { name: 'ActionBar', file: path.join(__dirname, '../src/ActionBar.tsx') },
    { name: 'ActionBarButton', id: 'action-bar-button', child: true, file: path.join(__dirname, '../src/ActionBarButton.tsx') },
];