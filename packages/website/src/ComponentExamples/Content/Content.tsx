import React, {useState, useEffect} from 'react';
import ReactMarkdown from 'react-markdown';

import {Spacing} from '@cmds/spacing';
import {Tabs, Tab} from '@cmds/tabs';

import {Header} from './Header';
import {componentPreviewRegister} from '~examples/ComponentPreview';
import {guidelinesRegister} from '~examples/Guidelines';
import {exampleRegister} from '~examples/Examples';
import {ComponentAPI} from './ComponentAPI';
import {InstallationInstructions} from './InstallationInstructions';

import {docsVariablesByName} from '../../docsVariablesByName';
import {ComponentSpecs} from './ComponentSpecs';

const Content = ({data}) => {
    const {ga = () => {}} = window;

    console.log('data', data);

    const {match} = data;
    const {params} = match;
    const {topic} = params;

    //  if topic is undefined - do what you're doing now.

    // if topic is one of the assigned, open that tab

    const {
        folderName,
        imports,
        childComponents,
        version,
        status,
        name,
        shortdesc,
        props,
        description,
        changelog,
        changelogData,
        qaHook,
    } = data;

    const componentSpecs = docsVariablesByName[name];

    const ComponentPreview = componentPreviewRegister[name];
    const ExampleMarkup = exampleRegister[name];
    const ComponentGuidelines = guidelinesRegister[name];

    const analyticsPage = topic ? `/${folderName}/${topic}` : `/${folderName}`;
    ga('set', 'page', analyticsPage);
    ga('set', 'title', `${folderName}`);
    ga('send', 'pageview');

    const hasChildComponents = !!(Boolean(childComponents) && childComponents.length > 0);

    const usageSection = guidelinesRegister[name] ? ['usage'] : [];
    const propsSection = props ? ['props'] : [];
    const testingSection = qaHook !== '' ? ['testing'] : [];
    const changelogSection = changelog ? ['changelog'] : [];
    const specs = componentSpecs ? ['specs'] : [];

    const constructedSections = [
        ...usageSection,
        'examples',
        ...propsSection,
        'installation',
        ...testingSection,
        ...changelogSection,
        ...specs,
    ];

    const [currentTab, setActiveTab] = useState(0);

    useEffect(() => {
        const componentTitle = exampleRegister[name].name;
        document.title = componentTitle ? componentTitle + ` component | CMDS Website` : `CMDS Website`;

        // on first load, set the active tab

        if (topic === undefined) {
            setActiveTab(0);
            return;
        }

        const activeTab = constructedSections.findIndex((section) => {
            return section === topic;
        });

        setActiveTab(activeTab);

        const targetId = document.querySelector(`#tab-name-${topic}`);

        if (targetId) {
            window.setTimeout(() => {
                targetId.scrollIntoView({behavior: 'smooth', block: 'start', inline: 'nearest'});
            }, 0);
        }
    }, []);

    return (
        <React.Fragment>
            <div className="c-content">
                <Header {...data} />
                <Tabs
                    appearance="dark"
                    id="component-tabs"
                    label="Component information"
                    activeTab={currentTab}
                    onSelect={(selectedIndex) => {
                        history.pushState({}, '', `/#/${folderName}/${constructedSections[selectedIndex]}`);
                        setActiveTab(selectedIndex);
                    }}>
                    {guidelinesRegister[name] && (
                        <Tab id="usage" title="Usage">
                            <Spacing vertical="medium">
                                <div className="doc-usage">
                                    <Spacing between="base">
                                        <h2 className="cmds-heading-headline--large">
                                            <span role="img" aria-label="Information icon" aria-hidden="false">
                                                ℹ️
                                            </span>{' '}
                                            Usage guidelines
                                        </h2>
                                        <ComponentGuidelines />
                                    </Spacing>
                                </div>
                            </Spacing>
                        </Tab>
                    )}
                    <Tab id="examples" title="Examples">
                        <div className="doc-examples">
                            <Spacing vertical="medium">
                                <Spacing between="base">
                                    <h2 className="cmds-heading-headline--large" id="examples">
                                        <span role="img" aria-label="Palette icon" aria-hidden="false">
                                            🌳
                                        </span>{' '}
                                        Examples
                                    </h2>
                                    <ExampleMarkup />
                                </Spacing>
                            </Spacing>
                        </div>
                    </Tab>
                    {props && (
                        <Tab id="props" title="Component API">
                            <Spacing vertical="medium">
                                <div className="doc-props">
                                    <Spacing between="base">
                                        <h1 className="cmds-heading-headline--large" id="props-header">
                                            <span role="img" aria-label="Gear icon" aria-hidden="false">
                                                ⚙️
                                            </span>{' '}
                                            Component API
                                        </h1>
                                        <Spacing below="large">
                                            {ComponentAPI(childComponents, folderName, props)}
                                        </Spacing>
                                        {hasChildComponents && (
                                            <React.Fragment>
                                                <h2 className="cmds-heading-headline--large">
                                                    <span role="img" aria-label="Gear icon" aria-hidden="false">
                                                        ⚙️
                                                    </span>{' '}
                                                    Child components API
                                                </h2>
                                                {childComponents.map((component) => {
                                                    return (
                                                        <React.Fragment>
                                                            <h3 className="cmds-heading-headline">
                                                                {component.displayName}
                                                            </h3>
                                                            <Spacing below="large">
                                                                {ComponentAPI(
                                                                    childComponents,
                                                                    folderName,
                                                                    component.props
                                                                )}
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
                    <Tab id="installation" title="Installation">
                        <Spacing vertical="medium">
                            <InstallationInstructions folderName={folderName} imports={imports} name={name} />
                        </Spacing>
                    </Tab>
                    {qaHook !== '' && (
                        <Tab id="testing" title="Testing">
                            <Spacing vertical="medium">
                                <div className="doc-changelog">
                                    <h2 className="cmds-heading-headline--large" id="qahook-heading">
                                        Testing instruction
                                    </h2>
                                    <Spacing vertical="base">
                                        Using the <code>id</code>, this component will output the following qa hook:{' '}
                                        <code>{qaHook}</code>
                                    </Spacing>
                                </div>
                            </Spacing>
                        </Tab>
                    )}
                    {Boolean(changelog) && (
                        <Tab id="changelog" title="Changelog">
                            <Spacing vertical="medium">
                                <div className="doc-changelog">
                                    <h2 className="cmds-heading-headline--large" id="changelog">
                                        <span role="img" aria-label="Bookmark tabs icon" aria-hidden="false">
                                            📑
                                        </span>{' '}
                                        Changelog
                                    </h2>
                                    <Spacing vertical="base">
                                        <ReactMarkdown source={changelogData} />
                                    </Spacing>
                                </div>
                            </Spacing>
                        </Tab>
                    )}
                    {Boolean(componentSpecs && componentSpecs.length !== 0) && (
                        <Tab id="specs" title="Specs">
                            <ComponentSpecs name={name} />
                        </Tab>
                    )}
                </Tabs>
            </div>
        </React.Fragment>
    );
};

export default Content;
