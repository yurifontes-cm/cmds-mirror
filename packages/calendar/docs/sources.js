const path = require('path');

module.exports = [
    {name: 'Calendar', file: path.join(__dirname, '../src/Calendar.tsx')},
    {name: 'Calendarpicker', child: true, file: path.join(__dirname, '../src/CalendarPicker.tsx'), id: 'calendarpicker'},
];