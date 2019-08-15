import React from 'react';
import ReactMarkdown from 'react-markdown';
import {CodeBlock} from '~components/CodeBlock';
import {DescriptionPanel} from '~components/DescriptionPanel';
import {ChangelogPanel} from '~components/ChangelogPanel';
import {Table, Th, Td} from '@cmds/table';
import {Feedback} from '~components/Feedback';
import {Spacing} from '@cmds/spacing';
import {exampleRegister} from '~components/Examples';

const renderProps = props => {
    return (
        <React.Fragment>
            <Spacing type="children">
                <h1 className="cmds-heading-headline--large"
                    id="props">Component API</h1>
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
                                        <code className="c-props__name">{`${key} `}</code>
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
            </Spacing>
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
    const {folderName, version, status, name, shortdesc, imports, props, cssDependencies, description, changelog, changelogData} = data;
    const ExampleMarkup = exampleRegister[name];

    return (
        <div className="c-content">
            <div className="c-section c-section--description">
                <Spacing type="outside" size="xx-large">
                    <Spacing type="children">
                        <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                            <div className="cmds-grid__item">
                                <h1 className="doc-h1">
                                    {name}
                                </h1>
                            </div>
                            <div className="cmds-grid__item cmds-grid--split">
                                <div className="cmds-grid cmds-grid--gutter-h-small">
                                    <div className="cmds-grid__item">
                                        <a href={`https://git.campmon.com/CMDS/cmds/tree/master/packages/${folderName}`}>Source code</a>
                                    </div>
                                    <div className="cmds-grid__item">
                                        <Feedback componentName={folderName} />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-small cmds-grid--v-center">
                            <div className="cmds-grid__item">
                                <span className="c-component-version">v{version}</span>
                            </div>
                            <div className="cmds-grid__item">
                                <span className={`${'c-component-status c-component-status'}--${status}`}>{status === 'under-review' ? 'Under review' : status}</span>
                            </div>
                        </div>
                        <div className="doc-shortdesc">
                            {shortdesc}
                        </div>
                    </Spacing>
                </Spacing>
                {description && (
                    <Spacing type="outside" size="large">
                        <DescriptionPanel source={`${description}`} />
                    </Spacing>
                )}
            </div>
            <div className="c-section">
                <Spacing type="outside" size="x-large">
                    <div>{props && renderProps(props)}</div>
                </Spacing>
            </div>
            <div className="c-section c-section--examples">
                <Spacing type="outside">
                    <h1 className="cmds-heading-headline--large"
                        id="examples">
                        Examples
                    </h1>
                </Spacing>
                <div className="c-example">
                    <ExampleMarkup />
                </div>
            </div>
            <div className="c-section">
                <Spacing type="outside">
                    <h2 className="cmds-heading-headline--large">Installation</h2>
                </Spacing>
                <p>Install the component dependency:</p>
                <CodeBlock>
                    {`npm install @cmds/${folderName}`}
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
            <div className="c-section c-section--changelog">
                <h2 className="cmds-heading-headline--large"
                    id="changelog">
                    Changelog
                </h2>
                <Spacing type="inside-vertical">
                    {Boolean(changelog) && <ChangelogPanel source={changelogData} />}
                </Spacing>
            </div>
        </div>
    );
};
