import React from 'react';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

const createCSSCodeBlock = (folderName, dependencies) => {

    const dependencyString = dependencies ? dependencies.map(dependency => `
@import '~${dependency}/dist/component.css';`) : '';
    const importString = `@import '@cmds/${folderName}/dist/component.css';`;

    return `${importString}
${dependencyString}`;
};

const InstallationInstructions = (data) => {
    const {cssDependencies, folderName, imports, name} = data;
    return (
        <div className="doc-install">
            <Spacing outsideSize="base">
                <h2 className="cmds-heading-headline--large">
                    <span role="img" aria-label="Hammer and spanner icon" aria-hidden="false">🛠</span> Installation
                </h2>
            </Spacing>
            <p>Install the component dependency:</p>
            <CodeBlock>
                {`yarn add @cmds/${folderName}`}
            </CodeBlock>
            <p>Include this component in your application</p>
            <CodeBlock>
                {`import {${imports ? imports : name}} from '@cmds/${folderName}';`}
            </CodeBlock>
            <p>Import CSS for the component:</p>
            <CodeBlock>
                {createCSSCodeBlock(folderName, cssDependencies)}
            </CodeBlock>
        </div>
    );
};

export {InstallationInstructions};