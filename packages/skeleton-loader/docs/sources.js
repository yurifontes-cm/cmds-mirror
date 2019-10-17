const path = require('path');

module.exports = [
    { name: 'SkeletonLoader', file: path.join(__dirname, '../src/SkeletonLoader.tsx') },
    { name: 'SkeletonLoaderRow', file: path.join(__dirname, '../src/SkeletonLoaderRow.tsx'), child: true, id: 'skeleton-loader-row' },
    { name: 'SkeletonLoaderItem', file: path.join(__dirname, '../src/SkeletonLoaderItem.tsx'), child: true, id: 'skeleton-loader-item' },
];
