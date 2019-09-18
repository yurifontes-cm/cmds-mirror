import React from 'react';
import ReactMarkdown from 'react-markdown';

import {Spacing} from '@cmds/spacing';
import {Tabs, Tab} from '@cmds/tabs';

import {Header} from './Header';
import {guidelinesRegister} from '~components/Guidelines';
import {exampleRegister} from '~components/Examples';
import {ComponentAPI} from './ComponentAPI';
import {InstallationInstructions} from './InstallationInstructions';

export const Content = ({data}) => {

    const {folderName, imports, version, status, name, shortdesc, props, description, changelog, changelogData} = data;
    const ExampleMarkup = exampleRegister[name];
    const ComponentGuidelines = guidelinesRegister[name];

    return (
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
                    <Spacing insideVerticalSize="medium">
                        <Spacing childrenSize="base">
                            <h1 className="cmds-heading-headline--large"
                                id="examples">
                                <span role="img" aria-label="Palette icon" aria-hidden="false">🌳</span> Examples
                            </h1>
                            <ExampleMarkup />
                        </Spacing>
                    </Spacing>
                </Tab>
                {props && (
                    <Tab id="props" title="Component API">
                        <Spacing insideVerticalSize="medium">
                            <div className="doc-props">
                                {ComponentAPI(props)}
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
    );
};
