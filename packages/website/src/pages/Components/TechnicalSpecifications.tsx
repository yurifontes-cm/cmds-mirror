import React, {useEffect, useState} from 'react';
import './TechnicalSpecifications.css';
import {Spacing} from '@cmds/spacing';
import {ComponentPanel} from '../../components/ComponentPanel';
import {Table, Tr, Th, Td} from '../../components/Table';
import {CodeSample} from '../../components/CodeSample';
import {CopyButton} from '../../components/CopyButton';
import {GithubIcon} from '../../components/Icon';
import {HeadingWithLink} from '../../components/HeadingLink';
import {MarkdownParser} from './MarkdownParser';
import {useParams} from 'react-router-dom';

import {TechSpecDescription} from './Componentdoc';

interface PropSpec {
    name: string | React.ReactNode;
    type: string;
    description: React.ReactNode;
}

interface PropTable {
    rows?: React.ReactNode;
    [key: string]: any;
}

const PropSpec = ({name, type, description}: PropSpec) => {
    return (
        <Tr>
            <Td>
                <code>{name}</code>
            </Td>
            <Td>{type}</Td>
            <Td>{description}</Td>
        </Tr>
    );
};

const PropTable = ({rows}: PropTable) => {
    return (
        <Table>
            <thead>
                <Tr>
                    <Th width="330px">Name</Th>
                    <Th width="200px">Type</Th>
                    <Th>Description</Th>
                </Tr>
            </thead>
            <tbody>{rows}</tbody>
        </Table>
    );
};


const CustomPropTable = ({rows}: any) => {
    return (
        <div>
            <Spacing top="large" bottom="small">
                <h2 id="tab-name-technical-custom-props" className="cmds-docs-heading-size-large">CSS Custom Properties</h2>
            </Spacing>
            <Spacing between="base">
                <p>The custom properties interface gives access to specific values in a component to extend the component to meet changing requirements.</p>
            </Spacing>
        <Table>
            <thead>
                <Tr>
                    <Th width="50%">Name</Th>
                    <Th>Description</Th>
                </Tr>
            </thead>
            <tbody>{rows.map((row, index) => {
                return (
                    <Tr key={index}>
                        <Td>
                            <CopyButton><code>{row.name}</code></CopyButton>
                        </Td>
                        <Td>{row.description}</Td>
                    </Tr>
                )
            })}</tbody>
        </Table>
        </div>
    );
};



const displayPropTableRows = (componentData: {[key: string]: any}) => {
    return Object.keys(componentData).map((key, index) => {
        const {description, defaultValue, required, type, tsType} = componentData[key];
        const declaredType = tsType || type;
        const hasPropTypeOptions = !tsType && type && type.name === 'enum';

        const hasSingleTypedOptions = tsType && tsType.name === 'literal';

        const hasMultipleTypedOptions =
            tsType &&
            tsType.elements &&
            tsType.elements.length > 0 &&
            Object.values(tsType.elements)[0].name === 'literal';

        const hasTypesWithArray = tsType && tsType.name === 'Array';

        const hasPropTypesWithShape = type && type['name'] === 'shape';

        const showDefaultValue = defaultValue && !hasPropTypeOptions && !hasMultipleTypedOptions;

        const ArrayValues = ({data}) => {
            return (
                <Spacing top="small">
                    <p>Array structure:</p>
                    <ul className="cmds-docs-properties-list">
                        {Object.keys(data).map((key, index) => {
                            const {name, description} = data[key];
                            return (
                                <li className="cmds-docs-properties-list__item">
                                    <code>{key}</code> ({name}){description && `: ${description}`}
                                </li>
                            );
                        })}
                    </ul>
                </Spacing>
            );
        };

        const AvailableValues = ({data}) => {
            return (
                <Spacing top="small">
                    <p>Available values:</p>
                    <ul className="cmds-docs-properties-list">
                        {data.map((val: {[key: string]: string}) => {
                            const isDefaultValue = defaultValue && defaultValue.value === val.value;

                            return (
                                <li className="cmds-docs-properties-list__item">
                                    <code>{val.value}</code> {isDefaultValue && <span>(default)</span>}
                                </li>
                            );
                        })}
                    </ul>
                </Spacing>
            );
        };

        const DefaultValue = ({value}) => {
            return (
                <Spacing top="small">
                    <p>
                        Default value: <code>{value}</code>
                    </p>
                </Spacing>
            );
        };

        return (
            <PropSpec
                name={
                    <React.Fragment>
                        <CopyButton style={{color: 'currentColor'}}>
                            <span>{`${key}`}</span>
                        </CopyButton>
                        {required && <span className="cmds-docs-properties-highlight">required</span>}
                    </React.Fragment>
                }
                type={declaredType && declaredType.name}
                description={
                    <div>
                        {tsType && tsType.name === 'signature' ? (
                            tsType.raw
                        ) : (
                            <MarkdownParser
                                className="cmds-docs-properties-description cmds-docs-styled-links"
                                data={description || (tsType && tsType.raw) || ''}
                            />
                        )}
                        {showDefaultValue && <DefaultValue value={defaultValue.value} />}
                        {hasSingleTypedOptions && (
                            <Spacing top="small">
                                <p>Available values:</p>
                                <ul className="cmds-docs-properties-list">
                                    <li className="cmds-docs-properties-list__item">
                                        <code>{tsType.value}</code>
                                    </li>
                                </ul>
                            </Spacing>
                        )}

                        {hasPropTypesWithShape && <ArrayValues data={type['value']} />}
                        {hasPropTypeOptions && <div>hi prop type<AvailableValues data={type.value} /></div>}
                        {hasMultipleTypedOptions && <AvailableValues data={tsType.elements} />}
                    </div>
                }
            />
        );
    });
};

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
    } = componentProps;

    const ChildComponentProps = () => {
        return (
            <React.Fragment>
                <Spacing top="large">
                    <h2 className="cmds-docs-heading-size-large">Child component properties</h2>
                </Spacing>
                {childComponents.map((component: {[key: string]: any}) => {

                    const {name} = component;

                    const hasMatchedTechnicalDescription = Boolean(techSpecDescription[name]);

                    return (
                        <React.Fragment>
                            <h3 className="cmds-docs-properties-heading-size-base">{component.displayName}</h3>
                            {hasMatchedTechnicalDescription ? <div className="cmds-docs-component-description cmds-docs-styled-links">
                                {techSpecDescription[name]}
                            </div> : null}
                            <PropTable rows={displayPropTableRows(component.props)} />
                        </React.Fragment>
                    );
                })}
            </React.Fragment>
        );
    };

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
                    <PropTable rows={displayPropTableRows(props)} />
                    {hasChildComponents && <ChildComponentProps />}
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
