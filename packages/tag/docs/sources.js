const path = require('path');

module.exports = [
    {name: 'Tag', file: path.join(__dirname, '../src/Tag.tsx')},
    {name: 'TagGroup', file: path.join(__dirname, '../src/TagGroup.tsx'), child: true, id: 'tag-group'},
    {name: 'TagAddButton', file: path.join(__dirname, '../src/TagAddButton.tsx'), child: true, id: 'tag-add-button'},
];