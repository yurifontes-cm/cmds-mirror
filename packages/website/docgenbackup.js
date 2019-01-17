const fs = require('fs');
const path = require('path');
const babelParser = require('@babel/parser');
const {Documentalist, NpmPlugin, TypescriptPlugin} = require('documentalist');

const typeMap = {
    TSNumberKeyword: 'Number',
    TSStringKeyword: 'String',
    TSFunctionType: 'Function',
    TSBooleanKeyword: 'Boolean',
    TSArrayType: 'Array',
    TSObjectKeyword: 'Object',
    TSVoidKeyword: 'Void'
};

const packages = fs
    .readdirSync('..')
    // .filter((e, i) => i === 1)
    .map(key => {
        // If not dir or if dir has no package.json, leave
        if (!fs.statSync(path.resolve('..', key)).isDirectory()) {
            return false;
        }

        let packageFile = {};

        try {
            packageFile = require(path.resolve('..', key, 'package.json'));
        } catch (e) {
            return false;
        }
        if (!packageFile['cmds:component']) {
            return false;
        }

        const name = packageFile['cmds:component'] || key;
        const menuName = packageFile['cmds:menuname'] || name;
        const {version} = packageFile;
        // if any @cmds peer dependencies are declared, we'll include these in documentation
        const cssDependencies = packageFile.peerDependencies
            ? Object.keys(packageFile.peerDependencies).filter(dependency => dependency.includes('@cmds'))
            : null;
        const folderName = key;
        const docPath = path.resolve(__dirname, '../../packages/', key, 'docs');
        const sources = path.join(docPath, 'sources.js');
        const changelogFile = path.join(docPath, 'CHANGELOG.md');
        const changelog = fs.existsSync(changelogFile) && fs.statSync(changelogFile).isFile();

        const docs = require(sources).map(src => {
            const {name, file} = src;

            const code = fs.readFileSync(file).toString();

            const changelogData = changelog ? fs.readFileSync(changelogFile).toString() : '';

            const transformed = babelParser.parse(code, {
                allowImportExportEverywhere: true,
                allowReturnOutsideFunction: true,
                allowSuperOutsideMethod: true,
                strictMode: true,
                sourceType: 'module',
                plugins: ['typescript', 'jsx', 'classProperties']
            });

            const componentDescription = transformed.comments.find(comment => comment.type === 'CommentBlock').value;

            // const {body} = transformed.program;

            // const isExportedProps = bodyNode => bodyNode.type === 'ExportNamedDeclaration' && bodyNode.declaration.id.name === 'Props';

            // const isNonExportedProps = bodyNode => bodyNode.type === 'TSInterfaceDeclaration' && bodyNode.id.name === 'Props';

            // const ComponentDeclaration = body.find(bodyNode => isExportedProps(bodyNode) || isNonExportedProps(bodyNode));

            // const PropsDec = ComponentDeclaration.declaration || ComponentDeclaration;

            // const PropsMap = PropsDec.body.body;

            // handle TSUnionType
            // TSLiteralType
            // better handle function

            // const transformedProps = PropsMap.map(prop => {
            //     const {key, optional, typeAnnotation} = prop;

            //     const annotation = typeAnnotation.typeAnnotation;

            //     // console.log('annotation', annotation);

            //     const type = annotation.typeName ? annotation.typeName.name : typeMap[annotation.type] || annotation.type;

            //     if (type === 'TSUnionType') {
            //         console.log('annotation', annotation);

            //         const types = annotation.types;

            //         const parsedTypes = types.map(item => {});
            //         console.log('types', types);
            //     }

            //     // console.log('type', type);
            //     // console.log('key', key);
            //     const {name} = key;

            //     return {
            //         name,
            //         optional,
            //         type
            //         // type
            //     };
            // });

            // console.log('props', transformedProps);

            console.log('End program!');

            // const componentDescription = transformed.comments.find(comment => comment.type === 'CommentBlock').value;

            // console.log(transformed);

            // console.log('description for: ', name);
            // console.log('-------------');
            // console.log('transformed', componentDescription);

            // console.log('-------------');

            // return new Documentalist()
            //     .use(/\.tsx?$/, new TypescriptPlugin())
            //     .documentGlobs(`./${name}/src/*.tsx`)
            //     .then(docData => {
            //         const changelogData = changelog ? fs.readFileSync(changelogFile).toString() : '';

            //         console.log('doc data', docData);
            //         return Object.assign(
            //             {},
            //             {
            //                 name: menuName,
            //                 cssDependencies,
            //                 folderName,
            //                 changelog,
            //                 changelogData,
            //                 version
            //             }
            //         );
            //     });

            const changelogData = changelog ? fs.readFileSync(changelogFile).toString() : '';

            return Object.assign(
                {},
                {
                    name: menuName,
                    cssDependencies,
                    folderName,
                    changelog,
                    changelogData,
                    version
                }
            );
        });

        return docs;
    });

const sortByName = (a, b) => {
    const nameA = a.name.toLowerCase();
    const nameB = b.name.toLowerCase();

    if (nameA < nameB) {
        return -1;
    }
    if (nameA > nameB) {
        return 1;
    }
    return 0;
};

const flattenedPackages = [].concat.apply([], packages).filter(Boolean);
// .sort(sortByName);

fs.writeFileSync(path.resolve('src', 'docs.js'), `const docs = ${JSON.stringify(flattenedPackages)}; module.exports = { docs };`, 'utf8');
console.log('Docs generated!');
