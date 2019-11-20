const path = require('path');

module.exports = [
    { name: 'Card', file: path.join(__dirname, '../src/Card.tsx') },
    { name: 'CardThumbnailIcon', file: path.join(__dirname, '../src/CardThumbnailIcon.tsx'), child: true, id: 'card-thumbnail-icon' },
];