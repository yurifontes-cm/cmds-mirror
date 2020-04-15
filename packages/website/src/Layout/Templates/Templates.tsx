import React, {PureComponent, useEffect} from 'react';
import ReactMarkdown from 'react-markdown';
import {Codeblock} from '@cmds/codeblock';
import {Spacing} from '@cmds/spacing';
import {Feedback} from '~components/Feedback';
import {CardLayoutExamples} from '~examples/Examples/CardLayoutExamples';
import {InstallationInstructions} from '~examples/Content/InstallationInstructions';
import {docs} from '../../docs';
import {Content} from '~examples/Content/DynamicContent';
import {exampleRegister} from '~examples/Examples';

const Templates = () => {
    useEffect(() => {
        document.title = `Templates | CMDS Website`;
    }, []);

    return (
        <div className="c-content">
            <div className="doc-description">
                <Spacing below="xx-large">
                    <Spacing between="base">
                        <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                            <div className="cmds-grid__item">
                                <h1 className="doc-h1">Templates</h1>
                            </div>
                            <div className="cmds-grid__item cmds-grid--split">
                                <Feedback componentName="Templates" />
                            </div>
                        </div>
                        <p className="doc-shortdesc">Layout templates are templates provided to assist with the structure of a page.</p>
                    </Spacing>
                </Spacing>
            </div>
            {docs
                .filter((component) => {
                    return component.category === 'templates';
                })
                .map((component: any, index: number) => {
                    const {folderName, description, imports, version, status, name, shortdesc, changelog, changelogData} = component;
                    const ExampleMarkup = exampleRegister[name];

                    return (
                        <Spacing between="base">
                            <h2 className="doc-h2 doc-h2--enlarged">{name}</h2>
                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-small cmds-grid--v-center">
                                <div className="cmds-grid__item">
                                    <span className="c-component-version">v{version}</span>
                                </div>
                                <div className="cmds-grid__item">
                                    <span className={`${'c-component-status c-component-status'}--${status}`}>{status === 'under-review' ? 'Under review' : status}</span>
                                </div>
                            </div>
                            <Spacing below="large">
                                <div className="doc-description">
                                    <ReactMarkdown source={`${description}`} />
                                </div>
                            </Spacing>
                            <h2 className="cmds-heading-headline--large"
                                id="examples">
                                <span role="img" aria-label="Palette icon" aria-hidden="false">🌳</span> Example
                            </h2>
                            <Spacing below="large">
                                <ExampleMarkup />
                            </Spacing>
                            <Spacing below="large">
                                <InstallationInstructions
                                    folderName={folderName}
                                    imports={imports}
                                    name={name}
                                />
                            </Spacing>
                            <Spacing below="large">
                                {changelog && (
                                    <div className="doc-changelog">
                                        <h2 className="cmds-heading-headline--large"
                                            id="changelog">
                                            <span role="img" aria-label="Bookmark tabs icon" aria-hidden="false">📑</span> Changelog
                                        </h2>
                                        <Spacing vertical="base">
                                            <ReactMarkdown source={changelogData} />
                                        </Spacing>
                                    </div>
                                )}
                            </Spacing>
                        </Spacing>
                    );
                })
            }
        </div>
    );
}

export {Templates};
