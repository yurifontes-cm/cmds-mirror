const chalk = require('chalk');
const shell = require('shelljs');
const scaffold = require('@cm-tools/scaffold');
const inquirer = require('inquirer');

const COMPONENT_DIR = 'templates/component';
const SRC_DIR = `${COMPONENT_DIR}/src`;
const DOCS_DIR = `${COMPONENT_DIR}/docs`;
const DEST_DIR = 'packages';

const WEBSITE_DOC_DIR = `templates/website`;

const convertCase = (str) =>
    str
        .split('-')
        .map((word) => `${word.charAt(0).toUpperCase()}${word.slice(1)}`)
        .join('');

inquirer
    .prompt([
        {
            type: 'input',
            name: 'componentName',
            message: 'What is your component name? (Kebab case e.g. drop-menu)'
        }
    ])
    .then((answers) => {
        const {componentName: componentName_KebabCase} = answers;

        const componentName_PascalCase = convertCase(componentName_KebabCase);

        const outputDir = `${DEST_DIR}/${componentName_KebabCase.toLowerCase()}`;

        const templateRenameRules = {
            Name: componentName_PascalCase,
            KebabName: componentName_KebabCase.toLowerCase(),
            PascalName: componentName_PascalCase
        };

        const configurations = [
            // components files

            {
                root: SRC_DIR,
                rules: templateRenameRules,
                files: [
                    {
                        input: `Component.tsx`,
                        output: `${componentName_PascalCase}.tsx`
                    },
                    {
                        input: `Component.scss`,
                        output: `${componentName_PascalCase}.scss`
                    },
                    {
                        input: `Component.spec.js`,
                        output: `${componentName_PascalCase}.spec.js`
                    },
                    `variables.js`,
                    `index.ts`
                ],
                outputDir: `${outputDir}/src`
            },
            // docs files
            {
                root: DOCS_DIR,
                rules: templateRenameRules,
                files: [`CHANGELOG.md`, `sources.js`],
                outputDir: `${outputDir}/docs`
            },
            // package files
            {
                root: COMPONENT_DIR,
                rules: templateRenameRules,
                files: ['package.json', 'babel.config.js', 'tsconfig.json', {
                    input: 'yarnrc.txt',
                    output: '.yarnrc',
                }],
                outputDir: `${outputDir}`
            },
            // website examples
            {
                root: WEBSITE_DOC_DIR,
                rules: templateRenameRules,
                files: [
                    {
                        input: 'GenericExamples.tsx',
                        output: `${componentName_PascalCase}Examples.tsx`,
                    },
                    {
                        input: 'GenericPreview.tsx',
                        output: `${componentName_PascalCase}Preview.tsx`,
                    },
                    {
                        input: 'index.ts',
                        output: 'index.ts',
                    },
                    {
                        input: 'GenericDocument.tsx',
                        output: `${componentName_PascalCase}Document.tsx`,
                    },
                    
                ],
                outputDir: `${DEST_DIR}/website/src/pages/Components/${componentName_PascalCase}`
            }
        ];

        configurations.forEach((config) => scaffold(config));

        console.log(chalk.blue(`New component: ${componentName_PascalCase} created. Setting up preview sandbox...`));

        shell.cp('-R', './templates/preview', `${outputDir}/preview`);

        // Copy npmrc
        shell.cp('-R', './templates/npmrc/npmrc.txt', `${outputDir}/.npmrc`);

        console.log(chalk.blue('Preview sandbox setup complete.'));

        shell.exec(`cd ${outputDir}`);

        console.log('done');
    });
