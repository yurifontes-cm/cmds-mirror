const path = require('path');

module.exports = [
    { name: 'InlineDialog', file: path.join(__dirname, '../src/InlineDialog.tsx') },
    { name: 'InlineDialogButton', child: true, id: 'inline-dialog-button', file: path.join(__dirname, '../src/InlineDialogButton.tsx') },
];