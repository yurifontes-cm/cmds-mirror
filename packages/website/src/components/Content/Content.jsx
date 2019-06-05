import React from 'react';
import ReactMarkdown from 'react-markdown';
import {CodeBlock} from '~components/CodeBlock';
import {ChangelogPanel} from '~components/ChangelogPanel';
import {Table, Th, Td} from '@cmds/table';
import {Feedback} from '~components/Feedback';
import {exampleRegister} from '~components/Examples';

const defaultText =
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';

const renderProps = props => {
    return (
        <React.Fragment>
            <div className="c-section">
                <h1 className="cmds-heading-headline--large"
                    id="props">Props</h1>
            </div>
            <div className="c-section">
                <Table className="c-props-table">
                    <thead>
                        <tr>
                            <Th style={{width: '25%'}} textAlign="left" verticalAlign="center">Name</Th>
                            <Th textAlign="left" verticalAlign="center">Type</Th>
                            <Th style={{width: '55%'}} textAlign="left" verticalAlign="center">Description</Th>
                        </tr>
                    </thead>
                    <tbody>
                        {Object.keys(props).map((key, index) => {
                            const {description, defaultValue, required, type} = props[key];

                            return (
                                <tr key={`tr-${index}`}>
                                    <Td style={{width: '25%'}}>
                                        <span className="c-props__name">{`${key} `}</span>
                                        {required && <span className="c-props--required">required</span>}
                                    </Td>
                                    <Td>
                                        <span>{type && type.name}</span>
                                    </Td>
                                    <Td style={{width: '40%'}}>
                                        <ReactMarkdown source={description} />
                                        {defaultValue && (
                                            <div>
                                                <h3 className="doc-enum__heading">Default value:</h3>
                                                <code>{defaultValue.value}</code>
                                            </div>
                                        )}
                                        {type && type.name === 'enum' && (
                                            <div>
                                                <h3 className="doc-enum__heading">Available values:</h3>
                                                <ul className="doc-enum__list">
                                                    {type.value.map(val => {
                                                        return <li><code>{val.value}</code></li>;
                                                    })}
                                                </ul>
                                            </div>
                                        )}
                                    </Td>
                                </tr>
                            );
                        })}
                    </tbody>
                </Table>
            </div>
        </React.Fragment>
    );
};

const createCSSCodeBlock = (folderName, dependencies) => {

    const dependencyString = dependencies ? dependencies.map(dependency => `
@import '~${dependency}/dist/component.css';`) : '';
    const importString = `@import '@cmds/${folderName}/dist/component.css';`;

    return `${importString}
${dependencyString}`;
};

export const Content = ({data}) => {
    const {folderName, version, status, name, imports, props, cssDependencies, description, changelog, changelogData} = data;
    const ExampleMarkup = exampleRegister[name];

    return (
        <div className="c-content">
            <div className="c-content__header">
                <div className="c-section c-section--description cmds-spacing--auto-large">
                    <h1 className="cmds-heading-headline--large">
                        {name}
                    </h1>
                    <div className="c-component-info">
                        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-small cmds-grid--v-center">
                            <div className="cmds-grid__item">
                                <span className="c-component-version">v{version}</span>
                            </div>
                            <div className="cmds-grid__item">
                                <span className={`${'c-component-status c-component-status'}--${status}`}>{status}</span>
                            </div>
                        </div>
                        <ReactMarkdown source={`${description || defaultText}`} />
                    </div>
                </div>
            </div>
            <div className="c-details">
                <div className="c-section c-section--examples">
                    <h1 className="cmds-heading-headline--large"
                        id="examples">
                        Examples
                    </h1>
                    <div className="c-example">
                        <div className="c-example-content cmds-spacing--auto-large">
                            <ExampleMarkup />
                        </div>
                    </div>
                </div>
                <div className="c-section c-section--instructions cmds-spacing--auto-large">
                    <h2 className="cmds-heading-headline--large"
                        id="instructions">
                        Instructions for usage
                    </h2>
                    <div className="c-tag">
                        <label className="c-tag-label">Install: </label>
                        <code>
                            npm install @cmds/
                            {folderName}
                        </code>
                    </div>
                    <div className="c-tag">
                        <label className="c-tag-label">Source: </label>
                        <a className="c-tag-link"
                            href={`https://git.campmon.com/CMDS/cmds/tree/master/packages/${folderName}`}>
                            Github
                        </a>
                    </div>
                    <div className="c-imports">
                        <div className="c-tag">
                            <label className="c-tag-label">React: </label>
                        </div>
                        <CodeBlock>
                            {`import React from 'react';
import {${imports ? imports : name}} from '@cmds/${folderName}';`}
                        </CodeBlock>

                        <div className="c-tag">
                            <label className="c-tag-label">SASS: </label>
                        </div>
                        <CodeBlock>
                            {createCSSCodeBlock(folderName, cssDependencies)}
                        </CodeBlock>
                    </div>
                </div>
                <div className="c-section c-section--instructions cmds-spacing--auto-large">
                    <Feedback componentName={folderName} />
                </div>
                <div className="c-section--properties cmds-spacing--auto-large">{props && renderProps(props)}</div>

                <div className="c-section c-section--changelog cmds-spacing--auto-large">
                    <h2 className="cmds-heading-headline--large"
                        id="changelog">
                        Changelog
                    </h2>
                    {Boolean(changelog) && <ChangelogPanel source={changelogData} />}
                </div>
            </div>
        </div>
    );
};
