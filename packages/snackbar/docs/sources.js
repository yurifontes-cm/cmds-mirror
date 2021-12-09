const path = require('path');

module.exports = [
    {name: 'Snackbar', type: 'parent', file: path.join(__dirname, '../src/Snackbar.tsx')},
    {name: 'SnackbarWrapper', type: 'child', file: path.join(__dirname, '../src/SnackbarWrapper.tsx'), child: true, id: 'snackbar-wrapper'},
    {name: 'SnackbarAction', type: 'definition', file: path.join(__dirname, '../src/SnackbarActionType.tsx'), id: 'snackbar-action'},
];