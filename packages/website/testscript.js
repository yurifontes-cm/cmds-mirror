const {Documentalist, NpmPlugin, TypescriptPlugin} = require('documentalist');
const path = require('path');
const {writeFileSync} = require('fs');

function generateDocumentalistData() {
    return (
        new Documentalist().use(/\.tsx?$/, new TypescriptPlugin())
        .documentGlobs('../*/src/**/*')
        .then(docs => JSON.stringify(docs, null, 2))
        .then(json => writeFileSync('docs.json', json))
    );
    // .then(content => fs.writeFileSync('buttonfile.js', content))
    // .catch(err => console.log('there was an error', error));
}

generateDocumentalistData();
