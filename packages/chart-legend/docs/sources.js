const path = require('path');

module.exports = [
    {name: 'ChartLegend', file: path.join(__dirname, '../src/ChartLegend.tsx')},
    {name: 'ChartData', type: 'definition', file: path.join(__dirname, '../src/ChartDataType.tsx'), id: 'chart-data'},
];
