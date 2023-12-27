import React, {useEffect, useState} from 'react';
import './TechnicalSpecifications.css';
import {Spacing} from '../../components/Spacing';
import {ComponentPanel} from '../../components/ComponentPanel';
import {CodeSample} from '../../components/CodeSample';
import {GithubIcon} from '../../components/Icon';
import {HeadingWithLink} from '../../components/HeadingLink';
import {MarkdownParser} from './MarkdownParser';
import {useParams} from 'react-router-dom';
import {PropTable} from './PropTable';
import {CustomPropTable} from './CustomPropTable';
import {ChildComponentProps} from './ChildComponentProps';
import {TableRowDisplay} from './TableRowDisplay';
import {docsQaHooksByName} from '../../data/docsQaHooksByName';

interface TechnicalSpecifications {
    componentProps: any;
    techSpecDescription: any;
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

    const qaHooksLookup = docsQaHooksByName as any;

    const qaHookData = qaHooksLookup[name] as any;

    console.log('qa hooks lookup: ', qaHooksLookup);

    console.log('qa hook data: ', qaHookData);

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

    console.log('what is qaHook: ', qaHook);

    return (
        <ComponentPanel>
            <Spacing bottom="24">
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
                    <Spacing bottom="16" top="48">
                        <HeadingWithLink
                            id="installation"
                            component={<h2 className="cmds-docs-heading-size-large">Installation</h2>}
                        />
                    </Spacing>
                    <Spacing between="24">
                        <p>Include this component in your application:</p>
                        <CodeSample>{`import {${imports ? imports : name}} from '@cmds/${folderName}';`}</CodeSample>
                        <p>Import CSS for the component:</p>
                        <CodeSample language="css">{createCSSCodeblock(folderName, cssDependencies)}</CodeSample>
                    </Spacing>
                </div>

                {Boolean(qaHook) && qaHook.length !== 0 && (
                    <React.Fragment>

                            <div id="tab-name-technical-testing" className="cmds-docs-qa-hook">
                                <Spacing bottom="16" top="48">
                                    <HeadingWithLink
                                        id="testing"
                                        component={<h2 className="cmds-docs-heading-size-large">Testing</h2>}
                                    />
                                </Spacing>
                                <Spacing bottom="16">
                                    <p>
                                       Classes to target for testing:
                                    </p>
                                </Spacing>
                                <Spacing between="24">
                                    {qaHookData.map(({title, value, description, id}) => {
                                        return (
                                            <Spacing between="16" key={id}>
                                                {title ? <h3 className="cmds-docs-heading-size-medium">{title}</h3> : null}
                                                {description ? <p>{description}</p> : null}
                                                <CodeSample>{`${value}`}</CodeSample>
                                            </Spacing>)
                                        })}
                                </Spacing>
                        </div>


                    </React.Fragment>
                )}

                {Boolean(changelog) && (
                    <div id="tab-name-technical-changelog" className="cmds-docs-changelog cmds-docs-styled-links">
                        <Spacing bottom="16" top="48">
                            <HeadingWithLink
                                id="changelog"
                                component={<h2 className="cmds-docs-heading-size-large">Changelog</h2>}
                            />
                        </Spacing>
                        <Spacing between="24">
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
