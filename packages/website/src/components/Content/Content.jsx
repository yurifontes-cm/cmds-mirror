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
                    id="props">
                    <a className="c-anchor-link"
                        href="#props">
                        Props
                    </a>
                </h1>
            </div>
            <div className="c-section c-section--wider">
                <Table>
                    <thead>
                        <tr>
                            <Th style={{width: '25%'}}>Name</Th>
                            <Th>Type</Th>
                            <Th>Default</Th>
                            <Th style={{width: '40%'}}>Description</Th>
                        </tr>
                    </thead>
                    <tbody>
                        {Object.keys(props).map((key, index) => {
                            const {description, defaultValue, required, type} = props[key];

                            return (
                                <tr key={`tr-${index}`}>
                                    <Td style={{width: '25%'}}>
                                        <code>{`${key} `}</code>
                                        {required && <span className="c-props--required">required</span>}
                                    </Td>
                                    <Td>
                                        <code>{type && type.name}</code>
                                    </Td>
                                    <Td>
                                        <code>{(defaultValue && defaultValue.value) || '-'}</code>
                                    </Td>
                                    <Td style={{width: '40%'}}>
                                        <ReactMarkdown source={description} />
                                        {type.name === 'enum' && (
                                            <div>
                                                <h3 className="doc-enum__heading">Available values:</h3>
                                                <ul className="doc-enum__list">
                                                    {type.value.map(val => {
                                                        return <li>{val.value}</li>;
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
@import '~${dependency}/dist/component';`) : '';
    const importString = `@import '~@cmds/${folderName}/dist/component';`;

    return `${importString}
${dependencyString}`;
};

export const Content = ({data}) => {
    const {folderName, version, name, props, cssDependencies, description, changelog, changelogData} = data;
    const ExampleMarkup = exampleRegister[name];

    return (
        <div className="c-content">
            <div className="c-details">
                <div className="c-section c-section--description cmds-spacing--auto-large">
                    <h1 className="cmds-heading-headline--large">
                        <a className="c-anchor-link"
                            href={`/${folderName}`}>
                            {name}
                        </a>
                        <p style={{'font-size': '14px', margin: '0px'}}>{version}</p>
                    </h1>
                    <div>
                        <ReactMarkdown source={`${description || defaultText}`} />
                    </div>
                </div>
                <div className="c-section c-section--examples">
                    <h1 className="cmds-heading-headline--large"
                        id="examples">
                        <a className="c-anchor-link"
                            href="#examples">
                            Examples
                        </a>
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
                        <a className="c-anchor-link"
                            href="#instructions">
                            Instructions for usage
                        </a>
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
import {${name}} from '@cmds/${folderName}';`}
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
                        <a className="c-anchor-link"
                            href="#changelog">
                            Changelog
                        </a>
                    </h2>
                    {Boolean(changelog) && <ChangelogPanel source={changelogData} />}
                </div>
            </div>
        </div>
    );
};
