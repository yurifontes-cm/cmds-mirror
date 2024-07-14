const fs = require('fs');
const path = require('path');

const publicFileList = [
    // frequently updated
    'cmds-website.css',
    'index.html',
    'main.js',
    // stuff we're okay with
    'opensans-semibold.woff2',
    'Hack-Regular.ttf',
    'LineGraphExample.png',
    'credits-price.png',
    'PieGraphExample.png',
    'created-app.png',
    'Graphik-Black.ttf',
    'Graphik-Bold.ttf',
    'Graphic-Medium.ttf',
    'Graphik-Semibold.ttf',
];

fs.readdirSync('./distpublic').filter((file) => {
    return !publicFileList.includes(file);
}).forEach((file) => {

    try {
        fs.unlinkSync(path.join('./distpublic', `${file}`));
        console.log(`File deleted: ${file}`);
      } catch (err) {
        // Handle specific error if any
        console.error(err.message);
      }
});