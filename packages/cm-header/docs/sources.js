const path = require('path');

module.exports = [
    {name: 'CmHeader', file: path.join(__dirname, '../src/CmHeader.tsx')},
    {name: 'CmAgencyAdminHeader', file: path.join(__dirname, '../src/CmAgencyAdminHeader.tsx'), child: true, id: 'cm-header-agency-admin'},
    {name: 'ActivePage', type: 'definition', file: path.join(__dirname, '../src/ActivePageType.tsx'), id: 'active-page'},
];
