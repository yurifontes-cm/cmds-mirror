import React, {useEffect, useState} from 'react';
import './TechnicalSpecifications.css';
import {Spacing} from '@cmds/spacing';
import {ComponentPanel} from '../../components/ComponentPanel';
import {CodeSample} from '../../components/CodeSample';
import {GithubIcon} from '../../components/Icon';
import {HeadingWithLink} from '../../components/HeadingLink';
import {MarkdownParser} from './MarkdownParser';
import {useParams} from 'react-router-dom';
import {PropTable} from './PropTable';
import {TechSpecDescription} from './Componentdoc';
import {CustomPropTable} from './CustomPropTable';
import {ChildComponentProps} from './ChildComponentProps';
import {TableRowDisplay} from './TableRowDisplay';

interface TechnicalSpecifications {
    componentProps: any;
    techSpecDescription: TechSpecDescription;
}

const TechnicalSpecifications = ({componentProps, techSpecDescription}: TechnicalSpecifications) => {
    const {
        childComponents,
        cssDependencies,
        folderName,
        imports,
        name,
        props,
        version,
        qaHook,
        changelog,
        changelogData,
        customPropsData,
        typeDefinitions,
    } = componentProps;

    const createCSSCodeblock = (packageFolderName: string, dependencies: []) => {
        const dependencyString = dependencies
            ? dependencies.map(
                  (dependency) => `
@import '~${dependency}/dist/component.css';`
              )
            : '';
        const importString = `@import '@cmds/${packageFolderName}/dist/component.css';`;

        return `${importString}
${dependencyString}`;
    };

    const hasChildComponents = !!(Boolean(childComponents) && childComponents.length > 0);

    const params = useParams();

    useEffect(() => {
        const {subtopic, topic} = params;

        if (subtopic) {
            const targetId = subtopic ? `#tab-name-${topic}-${subtopic}` : `#tab-name-${topic}`;

            const targetElement = document.querySelector(targetId);


            if (targetElement) {
                // window.setTimeout(() => {
                    targetElement.scrollIntoView({
                        // behavior: 'smooth',
                        // block: 'start',
                        // inline: 'nearest',
                    });
                // });
            }
        }
    }, []);

    return (
        <ComponentPanel>
            <Spacing bottom="base">
                <div id="tab-name-technical-properties" className="cmds-docs-properties">
                    <div style={{display: 'flex', justifyContent: 'space-between', width: '100%'}}>
                        <h2 className="cmds-docs-heading-size-large">Properties</h2>
                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: '1fr 24px',
                                alignItems: 'center',
                                gridGap: '1rem',
                            }}>
                            <p>Version {version}</p>
                            <a
                                style={{boxShadow: 'none', display: 'inline-flex'}}
                                href={`https://git.campmon.com/CMDS/cmds/tree/master/packages/${folderName}`}>
                                <GithubIcon />
                            </a>
                        </div>
                    </div>
                    <PropTable rows={<TableRowDisplay componentData={props} componentTypeDefinitions={typeDefinitions} />} />
                    {hasChildComponents && <ChildComponentProps childComponents={childComponents} techSpecDescription={techSpecDescription} typeDefinitions={typeDefinitions} />}
                    {customPropsData.length > 0 ? <CustomPropTable rows={customPropsData} /> : null}
                </div>
                <div id="tab-name-technical-installation" className="cmds-docs-installation">
                    <Spacing bottom="small" top="large">
                        <h2 className="cmds-docs-heading-size-large">Installation</h2>
                    </Spacing>
                    <Spacing between="base">
                        <p>Include this component in your application:</p>
                        <CodeSample>{`import {${imports ? imports : name}} from '@cmds/${folderName}';`}</CodeSample>
                        <p>Import CSS for the component:</p>
                        <CodeSample language="css">{createCSSCodeblock(folderName, cssDependencies)}</CodeSample>
                    </Spacing>
                </div>

                {Boolean(qaHook) && (
                    <div id="tab-name-technical-testing" className="cmds-docs-qa-hook">
                        <Spacing bottom="small" top="large">
                            <h2 className="cmds-docs-heading-size-large">Testing</h2>
                        </Spacing>
                        <Spacing between="base">
                            <p>Use this pattern for your QA hook:</p>
                            <CodeSample>{`${qaHook}`}</CodeSample>
                        </Spacing>
                    </div>
                )}

                {Boolean(changelog) && (
                    <div id="tab-name-technical-changelog" className="cmds-docs-changelog cmds-docs-styled-links">
                        <Spacing bottom="small" top="large">
                            <HeadingWithLink
                                id="changelog"
                                component={<h2 className="cmds-docs-heading-size-large">Changelog</h2>}
                            />
                        </Spacing>
                        <Spacing between="base">
                            <div className="cmds-docs-changelog__block">
                                <MarkdownParser data={changelogData} />
                            </div>
                        </Spacing>
                    </div>
                )}
            </Spacing>
        </ComponentPanel>
    );
};

export {TechnicalSpecifications};
