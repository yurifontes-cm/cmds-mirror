import React from 'react';
import ReactMarkdown from 'react-markdown';

import {Spacing} from '@cmds/spacing';
import {Tabs, Tab} from '@cmds/tabs';

import {Header} from './Header';
import {componentPreviewRegister} from '~components/ComponentPreview';
import {guidelinesRegister} from '~components/Guidelines';
import {exampleRegister} from '~components/Examples';
import {ComponentAPI} from './ComponentAPI';
import {InstallationInstructions} from './InstallationInstructions';

const Content = ({data}) => {

    const {folderName, imports, childComponents, version, status, name, shortdesc, props, description, changelog, changelogData, qaHook} = data;
    const ComponentPreview = componentPreviewRegister[name];
    const ExampleMarkup = exampleRegister[name];
    const ComponentGuidelines = guidelinesRegister[name];

    const hasChildComponents = !!(Boolean(childComponents) && childComponents.length > 0);

    return (
        <React.Fragment>
            <div className="c-content">
                <Header {...data} />
                <Tabs label="Component information">
                    {guidelinesRegister[name] && (
                        <Tab id="usage" title="Usage">
                            <Spacing insideVerticalSize="medium">
                                <div className="doc-usage">
                                    <Spacing childrenSize="base">
                                        <h2 className="cmds-heading-headline--large">
                                            <span role="img" aria-label="Information icon" aria-hidden="false">ℹ️</span> Usage guidelines
                                        </h2>
                                        <ComponentGuidelines />
                                    </Spacing>
                                </div>
                            </Spacing>
                        </Tab>
                    )}
                    <Tab id="examples" title="Examples">
                        <div className="doc-examples">
                            <Spacing insideVerticalSize="medium">
                                <Spacing childrenSize="base">
                                    <h2 className="cmds-heading-headline--large"
                                        id="examples">
                                        <span role="img" aria-label="Palette icon" aria-hidden="false">🌳</span> Examples
                                    </h2>
                                    <ExampleMarkup />
                                </Spacing>
                            </Spacing>
                        </div>
                    </Tab>
                    {props && (
                        <Tab id="props" title="Component API">
                            <Spacing insideVerticalSize="medium">
                                <div className="doc-props">
                                    <Spacing childrenSize="base">
                                        <h1 className="cmds-heading-headline--large"
                                            id="props">
                                            <span role="img" aria-label="Gear icon" aria-hidden="false">⚙️</span> Component API
                                        </h1>
                                        <Spacing outsideSize="large">
                                            {ComponentAPI(childComponents, folderName, props)}
                                        </Spacing>
                                        {hasChildComponents && (
                                            <React.Fragment>
                                                <h2 className="cmds-heading-headline--large">
                                                    <span role="img" aria-label="Gear icon" aria-hidden="false">⚙️</span> Child components API
                                                </h2>
                                                {childComponents.map((component) => {
                                                    return (
                                                        <React.Fragment>
                                                            <h3 className="cmds-heading-headline">{component.displayName}</h3>
                                                            <Spacing outsideSize="large">
                                                                {ComponentAPI(childComponents, folderName, component.props)}
                                                            </Spacing>
                                                        </React.Fragment>
                                                    );
                                                })}
                                            </React.Fragment>
                                        )}
                                    </Spacing>
                                </div>
                            </Spacing>
                        </Tab>
                    )}
                    <Tab id="install" title="Installation">
                        <Spacing insideVerticalSize="medium">
                            <InstallationInstructions
                                folderName={folderName}
                                imports={imports}
                                name={name}
                            />
                        </Spacing>
                    </Tab>
                    {qaHook !== '' && (
                        <Tab id="Testing" title="Testing">
                        <Spacing insideVerticalSize="medium">
                            <div className="doc-changelog">
                                <h2 className="cmds-heading-headline--large"
                                    id="qahook-heading">
                                    Testing instruction
                                </h2>
                                <Spacing insideVerticalSize="base">
                                    Using the <code>id</code>, this component will output the following qa hook: <code>{qaHook}</code>
                                </Spacing>
                            </div>
                        </Spacing>
                    </Tab>
                    )}
                    {Boolean(changelog) && (
                        <Tab id="changelog" title="Changelog">
                            <Spacing insideVerticalSize="medium">
                                <div className="doc-changelog">
                                    <h2 className="cmds-heading-headline--large"
                                        id="changelog">
                                        <span role="img" aria-label="Bookmark tabs icon" aria-hidden="false">📑</span> Changelog
                                    </h2>
                                    <Spacing insideVerticalSize="base">
                                        <ReactMarkdown source={changelogData} />
                                    </Spacing>
                                </div>
                            </Spacing>
                        </Tab>
                    )}
                </Tabs>
            </div>
        </React.Fragment>
    );
};

export default Content;