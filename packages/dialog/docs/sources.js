const path = require('path');

module.exports = [
    {id: 'dialog', name: 'Dialog', file: path.join(__dirname, '../src/Dialog.tsx')},
    {id: 'alert-dialog', name: 'AlertDialog', child: true, file: path.join(__dirname, '../src/AlertDialog.tsx')},
    {id: 'choice-dialog', name: 'ChoiceDialog', child: true, file: path.join(__dirname, '../src/ChoiceDialog.tsx')},
    {id: 'promotional-dialog', name: 'PromotionalDialog', child: true, file: path.join(__dirname, '../src/PromotionalDialog.tsx')},
    {id: 'create-dialog', name: 'CreateDialog', child: true, file: path.join(__dirname, '../src/CreateDialog.tsx')},
    {id: 'content-dialog', name: 'ContentDialog', child: true, file: path.join(__dirname, '../src/ContentDialog.tsx')},
    {name: 'CreateDialogPanel', type: 'definition', file: path.join(__dirname, '../src/CreateDialogPanelType.tsx'), id: 'create-dialog-panel'},
];