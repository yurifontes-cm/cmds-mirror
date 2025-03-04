const fs = require('fs');
const path = require('path');
const docGen = require('react-docgen');

// eslint-disable-next-line max-statements
const packages = fs.readdirSync('..').map((key) => {
    // console.log('Generating doc for:', key);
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

    if (name.includes('testcomponent')) {
        return false;
    }

    const status = packageFile['cmds:status'] || status;
    const menuName = packageFile['cmds:menuname'] || name;
    const shortdesc = packageFile['cmds:shortdesc'];
    const keywords = packageFile.keywords || [];
    const {category} = packageFile;
    const imports = packageFile['cmds:imports'] ? packageFile['cmds:imports'] || imports : null;
    const {version} = packageFile;
    // if any @cmds peer dependencies are declared, we'll include these in documentation
    const cssDependencies = packageFile.peerDependencies
        ? Object.keys(packageFile.peerDependencies).filter((dependency) => dependency.includes('@cmds'))
        : null;
    const folderName = key;
    const docPath = path.resolve(__dirname, '../../packages/', key, 'docs');
    const srcPath = path.resolve(__dirname, '../../packages/', key, 'src');
    const sources = path.join(docPath, 'sources.js');
    const customPropsFile = path.join(docPath, 'customProps.js');
    // what will happen if it doesn't find one
    const variableFile = path.join(srcPath, 'variables.js');
    const themingFile = path.join(srcPath, 'theming.js');
    const changelogFile = path.join(docPath, 'CHANGELOG.md');
    const qaHooksFile = path.join(docPath, 'qaHooks.js');
    const changelog = fs.existsSync(changelogFile) && fs.statSync(changelogFile).isFile();

    const qaHooks = fs.existsSync(qaHooksFile) && fs.statSync(qaHooksFile).isFile();
    const variables = fs.existsSync(variableFile) && fs.statSync(variableFile).isFile();
    const theming = fs.existsSync(themingFile) && fs.statSync(themingFile).isFile();
    const customProps = fs.existsSync(customPropsFile) && fs.statSync(customPropsFile).isFile();

    const requiredSources = require(sources);
    // sources come as an array, we'll map over what we have
    const docs = requiredSources.map((src) => {
        const {file, child, type, name: docName} = src;

        // read in the code as a string
        const code = fs.readFileSync(file).toString();

        const variablesData = variables ? require(variableFile) : [];

        const themingData = theming ? require(themingFile) : [];

        const customPropsData = customProps ? require(customPropsFile) : [];

        const qaHook = qaHooks ? require(qaHooksFile) : [];

        const changelogData = changelog ? fs.readFileSync(changelogFile).toString() : '';

        const gen = docGen.parse(code);

        const isChildComponent = !!child;

        const isTypeDefinition = type === 'definition';

        const currentChildComponents = requiredSources.filter((source) => {
            return source.child || source.type === 'child';
        }).map((source) => {
            return source.id;
        });

        const typeDefinitions = requiredSources.filter((source) => {
            return source.type === 'definition';
        }).map((source) => {
            return source.id;
        });

        return Object.assign(gen, {
            name: isChildComponent || isTypeDefinition ? src.id : menuName,
            docName,
            category,
            isChildComponent,
            childComponents: currentChildComponents,
            shortdesc,
            cssDependencies,
            folderName,
            imports,
            changelog,
            changelogData,
            variablesData,
            themingData,
            customPropsData,
            typeDefinitions,
            status,
            version,
            qaHook,
            keywords,
            type,
        });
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

const groupBy = (key) => (arr) => {
    return arr.reduce((acc, curr) => {
        const keyVal = curr[key];

        const existsInObject = Boolean(acc[keyVal]);

        const result = {
            ...acc,
            [keyVal]: existsInObject ? [...acc[keyVal], curr] : [curr],
        };

        return result;
    }, {});
};

const flattenedPackages = [].concat
    .apply([], packages)
    .filter(Boolean)
    .sort(sortByName);

const docs = flattenedPackages.map((docComponent) => {
    const {childComponents, typeDefinitions} = docComponent;

    const getChildData = (childDataArray) => {
        return childDataArray.map((childComponentName) => {
            return flattenedPackages.find((componentDoc) => {
                return componentDoc.name === childComponentName;
            });
        });
    }

    const hasChildComponents = Boolean(childComponents) && childComponents.length > 0;

    const hasTypeDefinitions = Boolean(typeDefinitions) && typeDefinitions.length > 0;

    const childComponentsArray = hasChildComponents ? getChildData(childComponents) : [];

    const typeDefinitionsArray = hasTypeDefinitions ? getChildData(typeDefinitions) : [];

    const typeDefinitionDictionary = typeDefinitionsArray.reduce((acc, curr) => {
        const {docName, props, name, type} = curr;

        // work around for union type definitions as react docgen needs an interface.
        const isUnionType = Boolean(props.union);

        const attachedProps = isUnionType ? {
            ...props.union.tsType,
        } : props;

        return {
            ...acc,
            [docName]: attachedProps,
        };
    }, {});

    return {
        ...docComponent,
        childComponents: childComponentsArray,
        typeDefinitions: typeDefinitionDictionary,
    };
});

const browseComponentsData = docs
    .filter((doc) => !doc.isChildComponent && doc.type !== 'definition' && doc.type !== 'child')
    .map((item) => {
        const {displayName, folderName, category, keywords} = item;

        return {
            keywords,
            category,
            id: folderName,
            label: displayName,
            value: folderName,
        };
    });

const filterChildComponents = (component) => {

    const isParent = !component.isChildComponent && component.type !== 'definition';

    return isParent;
}

const groupByCategory = groupBy('category');

const docsByName = docs.filter(filterChildComponents).reduce((acc, curr) => {
    const keyVal = curr.name;

    return {
        ...acc,
        [keyVal]: curr,
    };
}, {});

const docsVariablesByName = docs.filter(filterChildComponents).reduce((acc, curr) => {
    const {variablesData, name: keyVal} = curr;

    return {
        ...acc,
        [keyVal]: variablesData,
    };
}, {});

const docsThemingByName = docs.filter(filterChildComponents).reduce((acc, curr) => {
    const {themingData, name: keyVal} = curr;

    return {
        ...acc,
        [keyVal]: themingData,
    };
}, {});


const docsThemingGlobal = docs.filter(filterChildComponents).reduce((acc, curr) => {

    const {themingData} = curr;

    const globalThemingData = themingData.filter((theme) => {
        return theme.category === 'Global' && !acc.find(el => {
            return el.value === theme.value;
        });
    }).map((theme) => {
        return {
            ...theme,
            value: theme.value,
            displayProperty: theme.displayProperty,
        }
    });

    return [...acc, ...globalThemingData];

}, []);

const docsQaHooksByName = docs.filter(filterChildComponents).reduce((acc, curr) => {
    const {qaHook, name: keyVal} = curr;

    return {
        ...acc,
        [keyVal]: qaHook,
    };
}, {});

const browseComponentsByCategory = groupByCategory(browseComponentsData);

const folderNameByCategory = docs.reduce((acc, curr) => {
    const {category, folderName} = curr;

    return {
        ...acc,
        [`/${folderName}`]: category,
    };
}, {});

const categories = docs.reduce((acc, curr) => {
    const {category} = curr;

    return acc.includes(category) ? acc : [...acc, category];
}, []);

const navigationData = docs.filter(filterChildComponents).map((component) => {
    const {name, folderName} = component;

    return {
        name,
        folderName,
    };
});

const docsCustomPropsComponents = docs.filter((component) => {
    const {customPropsData: customPropsInfo} = component;

    return customPropsInfo.length > 0;

}).filter(filterChildComponents);

const allCustomProperties = docsCustomPropsComponents.map((component) => {
    return component.customPropsData.map((componentData) => {
        return {
            ...componentData,
            id: componentData.name,
            displayText: componentData.name,
            componentName: component.name,
            identifier: component.folderName,
            searchType: 'custom-props',
        }
    })
}).flat();

const docsCustomPropsByName = docsCustomPropsComponents.reduce((acc, curr) => {
        const {customPropsData: customPropsInfo, name: keyVal, folderName} = curr;

        /**
         * {
                name: '--cmds-interface-spacing-tiny',
                description: 'Default spacing value for tiny',
            },
         */

        const customPropSet = customPropsInfo.reduce((customPropsAcc, customPropsCurr) => {

            return {
                ...customPropsAcc,
                [`${customPropsCurr.name}`]: {
                    ...customPropsCurr,
                    name: keyVal,
                    identifier: folderName,
                },
            }
        }, {});

        return {
            ...acc,
            ...customPropSet,
        };
    }, {});

fs.writeFileSync(
    path.resolve('src/data', 'customPropsData.js'),
    `export const customPropsData = ${JSON.stringify(allCustomProperties)};`,
    'utf8'
);

fs.writeFileSync(
    path.resolve('src/data', 'globalThemeData.js'),
    `export const globalThemeData = ${JSON.stringify(docsThemingGlobal)};`,
    'utf8'
);

fs.writeFileSync(
    path.resolve('src/data', 'docsCustomPropsByName.js'),
    `export const docsCustomPropsByName = ${JSON.stringify(docsCustomPropsByName)};`,
    'utf8'
);

fs.writeFileSync(
    path.resolve('src/data', 'docsVariablesByName.js'),
    `export const docsVariablesByName = ${JSON.stringify(docsVariablesByName)};`,
    'utf8'
);

fs.writeFileSync(
    path.resolve('src/data', 'docsThemingByName.js'),
    `export const docsThemingByName = ${JSON.stringify(docsThemingByName)};`,
    'utf8'
);

fs.writeFileSync(
    path.resolve('src/data', 'docsQaHooksByName.js'),
    `export const docsQaHooksByName = ${JSON.stringify(docsQaHooksByName)};`,
    'utf8'
);

fs.writeFileSync(
    path.resolve('src/data', 'browseComponentsData.js'),
    `export const browseComponentsData = ${JSON.stringify(browseComponentsData)};`,
    'utf8'
);

fs.writeFileSync(
    path.resolve('src/data', 'browseComponentsByCategory.js'),
    `export const browseComponentsByCategory = ${JSON.stringify(browseComponentsByCategory)};`,
    'utf8'
);

fs.writeFileSync(
    path.resolve('src/data', 'navigationData.js'),
    `export const navigationData = ${JSON.stringify(navigationData)};`,
    'utf8'
);

fs.writeFileSync(
    path.resolve('src/data', 'categories.js'),
    `export const categories = ${JSON.stringify(categories)};`,
    'utf8'
);

fs.writeFileSync(
    path.resolve('src/data', 'folderNameByCategory.js'),
    `export const folderNameByCategory = ${JSON.stringify(folderNameByCategory)};`,
    'utf8'
);

fs.writeFileSync(path.resolve('src/data', 'docs.js'), `export const docs = ${JSON.stringify(docs)};`, 'utf8');

fs.writeFileSync(
    path.resolve('src/data', 'docsByName.js'),
    `export const docsByName = ${JSON.stringify(docsByName)};`,
    'utf8'
);

console.log('Docs generated!');
