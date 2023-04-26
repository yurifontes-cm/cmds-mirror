const path = require('path');

module.exports = [
    { name: 'Card', file: path.join(__dirname, '../src/Card.tsx') },
    { name: 'CardThumbnailIcon', file: path.join(__dirname, '../src/CardThumbnailIcon.tsx'), child: true, id: 'card-thumbnail-icon' },
    { name: 'BaseCard', file: path.join(__dirname, '../src/BaseCard.tsx'), child: true, id: 'base-card' },
    { name: 'CardActionsData', type: 'definition', file: path.join(__dirname, '../src/CardActionsDataType.tsx'), id: 'card-actions-data' },
];