import React from 'react';

import {CodeBlock} from '~components/CodeBlock';
import {DescriptionPanel} from '~components/DescriptionPanel';
import {ChangelogPanel} from '~components/ChangelogPanel';
import {Feedback} from '~components/Feedback';
import {Spacing} from '@cmds/spacing';
import {exampleRegister} from '~components/Examples';
import {ComponentAPI} from './ComponentAPI';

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
            <div className="doc-description">
                <Spacing outsideSize="xx-large">
                    <Spacing childrenSize="base">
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
                    <Spacing outsideSize="large">
                        <DescriptionPanel source={`${description}`} />
                    </Spacing>
                )}
            </div>
            <div className="doc-props">
                <Spacing outsideSize="x-large">
                    <div>{props && ComponentAPI(props)}</div>
                </Spacing>
            </div>
            <div className="dox-examples">
                <Spacing outsideSize="base">
                    <h1 className="cmds-heading-headline--large"
                        id="examples">
                        Examples
                    </h1>
                </Spacing>
                <div className="c-example">
                    <ExampleMarkup />
                </div>
            </div>
            <div className="doc-install">
                <Spacing outsideSize="base">
                    <h2 className="cmds-heading-headline--large">Installation</h2>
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
            <div className="doc-changelog">
                <h2 className="cmds-heading-headline--large"
                    id="changelog">
                    Changelog
                </h2>
                <Spacing insideVerticalSize="base">
                    {Boolean(changelog) && <ChangelogPanel source={changelogData} />}
                </Spacing>
            </div>
        </div>
    );
};
