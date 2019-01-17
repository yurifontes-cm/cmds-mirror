const path = require('path');
const typedoc = require('typedoc');
const fs = require('fs');
const outPath = path.join('./', 'test-file.json');
const filePaths = [path.join('../button/src/', 'Button.tsx')];

const typedocOptions = {
    exclude: '**/node_modules/**',
    excludePrivate: true,
    ignoreCompilerErrors: true,
    includeDeclarations: true,
    logger: 'none',
    mode: 'modules',
    tsconfig: '../../tsconfig.json'
};
// Setup our TypeDoc app
const app = new typedoc.Application(typedocOptions);

// Actually generate the JSON file
app.generateJson(filePaths, outPath);

// Parse it
const json = JSON.parse(fs.readFileSync(outPath, 'utf8'));

const cleanupJson = json => {
    const {children} = json;

    const childrenOfChildren = children[0].children;

    const props = childrenOfChildren.find(item => item.name === 'Props');

    const propItems = props.children.map(propItem => {
        const type = propItem.type;

        const exactType = type.type;

        const optional = exactType === 'union' && type.types.some(item => item.name === 'undefined');

        const currentType = !type.types
            ? type.name
            : type.types.reduce((acc, curr, index) => {
                  // console.log('curr: ', curr);

                  if (curr.name === 'undefined') {
                      return acc;
                  }

                  if (curr.name) {
                      return `${acc}${curr.name}`;
                  }

                  if (curr.type === 'reflection') {
                      console.log('declaration:: ', curr.declaration);
                      console.log('signatures: ', curr.declaration.signatures);

                  }

                  if (curr.value) {
                  }

                  return `${acc}${curr.value}${index !== type.types.length - 1 ? ` | ` : ''}`;
              }, '');

        // need to know if any properties are optional (via undefined)
        // need to be able to join unions
        return {
            name: propItem.name,
            type: currentType,
            optional
        };
    });

    console.log('propitems', propItems);
    // console.log('props', props);

    return json;
};

// Clean up our JSON with a special function that removes unnecessary stuff
const cleaned = cleanupJson(json);

fs.writeFileSync('banner.json', cleaned);

// // Parse it
// var json = JSON.parse(fs.readFileSync(outPath, 'utf8'));
