const path = require('path');

module.exports = [
    {name: 'ActivityGauge', file: path.join(__dirname, '../src/ActivityGauge.tsx')},
    {name: 'ActivityGaugeData', type: 'definition', file: path.join(__dirname, '../src/ActivityGaugeDataType.tsx'), id: 'activity-gauge-data'},
];
