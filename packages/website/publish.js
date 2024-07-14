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
    'credits-price.png',
    'LineGraphExample.png',
    'PieGraphExample.png',
    'created-app.png',
    'Graphik-Black.ttf',
    'Graphik-Bold.ttf',
    'Graphic-Medium.ttf',
    'Graphik-Semibold.ttf',
];

const BUILD_FOLDER = './distpublic';

const OUTPUT_FOLDER = '../../../frontend';


fs.readdirSync('./distpublic').filter((file) => {
    // make sure its from the good list of files
    return publicFileList.includes(file);
}).forEach((file) => {

    const srcFile = path.join(BUILD_FOLDER, file);
    const outputFile = path.join(OUTPUT_FOLDER, file);

    fs.copyFile(srcFile, outputFile, (err) => {
        if (err) {
            console.log(`Error Found:`, err);
        } else {
            console.log(`Copied ${file} to ${OUTPUT_FOLDER}`);
        }
    });
});