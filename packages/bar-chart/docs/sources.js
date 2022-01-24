const path = require('path');

module.exports = [
    {name: 'BarChart', file: path.join(__dirname, '../src/BarChart.tsx')},
    {name: 'BarData', type: 'definition', file: path.join(__dirname, '../src/BarDataType.tsx'), id: 'bar-data'},
];
