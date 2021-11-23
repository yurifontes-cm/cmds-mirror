const path = require('path');

module.exports = [
    { name: 'Snackbar', file: path.join(__dirname, '../src/Snackbar.tsx') },
    { name: 'SnackbarWrapper', file: path.join(__dirname, '../src/SnackbarWrapper.tsx'), child: true, id: 'snackbar-wrapper' },
];