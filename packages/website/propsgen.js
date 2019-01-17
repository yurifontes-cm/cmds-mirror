const {Documentalist, NpmPlugin, TypescriptPlugin} = require('documentalist');
const path = require('path');
const {writeFileSync} = require('fs');
const fs = require('fs');

// needs to go file by file

const packages = fs.readdirSync('..').filter(package => package !== '.DS_Store');

packages.map(package => {
    console.log(`Documenting package: ${package}`);
    
    return new Documentalist()
        .use(
            /\.tsx?$/,
            new TypescriptPlugin({
                // includeDeclarations: false,
                includeNonExportedMembers: false,
                excludePaths: ['/node_modules/'],
                verbose: false,
                tsconfigPath: '../../tsconfig.json'
            })
        )
        .documentGlobs(`../${package}/src/*.tsx`)
        .then(docs => JSON.stringify(docs.typescript, null, '\t'))
        .then(json => writeFileSync(`${package}.json`, json));
        
});

// console.log('packages', packages);

// function generateDocumentalistData() {
//     return new Documentalist()
//         .use(
//             /\.tsx?$/,
//             new TypescriptPlugin({
//                 // includeDeclarations: false,
//                 includeNonExportedMembers: false,
//                 excludePaths: ['/node_modules/'],
//                 verbose: false,
//                 tsconfigPath: '../../tsconfig.json'
//             })
//         )
//         .use('package.json', new NpmPlugin())
//         .documentGlobs('../*/src/*.tsx', '../*/package.json')
//         .then(docs => {
//             // console.log('what docs', docs);
//         });
//     //     JSON.stringify(docs.typescript, null, '\t'))
//     // .then(json => writeFileSync('docs.json', json));
// }

// generateDocumentalistData();
