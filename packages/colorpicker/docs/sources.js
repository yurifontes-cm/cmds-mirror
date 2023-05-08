const path = require('path');

module.exports = [
    {name: 'Colorpicker', file: path.join(__dirname, '../src/Colorpicker.tsx')},
    {name: 'Swatchpicker', child: true, file: path.join(__dirname, '../src/Swatchpicker.tsx')},
];
