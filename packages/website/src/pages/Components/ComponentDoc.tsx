import React, {useEffect, useState} from 'react';
import {Spacing} from '../../components/Spacing';
import {IntroPreview} from '../../components/IntroPreview';
import {PageHeading} from '../../components/PageHeading';
import {ContentErrorBoundary} from '../../components/ContentErrorBoundary';

import {Tabs, Tab} from '@cmds/tabs';
import {docsByName} from '../../data/docsByName';
import {docsVariablesByName} from '../../data/docsVariablesByName';
import {docsThemingByName} from '../../data/docsThemingByName';

import {TechnicalSpecifications} from './TechnicalSpecifications';
import {ExamplesPanel} from './ExamplesPanel';
import {DesignSpecs} from './DesignSpecs';
import {ThemingSpecs} from './ComponentTheming';
import {useLocation} from 'react-router-dom';

export interface TechSpecDescription {
    [key: string]: React.ReactNode;
}

interface ComponentDoc {
    name: any;
    previewSlot?: React.ReactNode;
    guideSlot?: React.ReactNode;
    exampleSlot?: React.ReactNode;
    interactionSlot?: React.ReactNode;
    techSpecDescription?: TechSpecDescription;
    routeProps: any;
}

const ComponentDoc = ({
    name,
    previewSlot,
    guideSlot,
    exampleSlot,
    interactionSlot,
    routeProps,
    techSpecDescription = {},
}: ComponentDoc) => {
    const {match} = routeProps;
    const {params} = match;
    const {topic, subtopic} = params;
    const docLookup = docsByName as any;

    const variablesLookup = docsVariablesByName as any;

    const libraryComponent = docLookup[name] as any;

    const {folderName} = libraryComponent;

    const componentSpecs = variablesLookup[name] as any;

    const themingLookup = docsThemingByName as any;

    const themingSpecs = themingLookup[name];

    const componentName = name.toLowerCase().replace(/\s+/g, '-');

    const [currentTab, setActiveTab] = useState('examples');

    const activeTopicMap: {[key: string]: string} = {
        examples: 'examples',
        design: 'design',
        technical: 'technical',
        interaction: 'interaction',
        theming: 'theming',
        0: 'examples',
        1: 'technical',
        2: 'design',
        3: 'theming',
    };

    const location = useLocation();

    useEffect(() => {
        if (topic === undefined && location.hash === '') {
            setActiveTab('examples');
            return;
        }

        const activeTabTopic = activeTopicMap[topic] || activeTopicMap.examples;

        setActiveTab(activeTabTopic);

        const targetId = `#tab-name-${topic}`;

        const targetElement = document.querySelector(targetId);

        if (!subtopic && targetElement && location.hash === '') {
            window.setTimeout(() => {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                    inline: 'nearest',
                });
            }, 0);
        }
    }, []);

    useEffect(() => {
        if (location.hash !== '') {
            const selection = location.hash.includes('?') ? location.hash.split('?')[0] : location.hash;
            const activeHeading = location.hash !== '' ? document.querySelector(`${selection}`) : undefined;

            if (activeHeading) {
                // i don't actually know why its 300ms, but if i make it any shorter, it does not work
                setTimeout(() => {
                    activeHeading.scrollIntoView();
                }, 300);
            }
        }
    }, [currentTab]);

    return (
        <div>
            <PageHeading title={name} introduction={libraryComponent.shortdesc} status={libraryComponent.status} />

            <IntroPreview>
                <ContentErrorBoundary>{previewSlot}</ContentErrorBoundary>
            </IntroPreview>

            <Spacing bottom="48" top="48">
                {guideSlot}
            </Spacing>

            <div className="cmds-docs-component-categories">
                <Tabs
                    id={`tab-${componentName}`}
                    label="Component categories"
                    appearance="default"
                    activeTab={currentTab}
                    onSelect={(tab, tabId) => {
                        setActiveTab(tabId as string);
                        const getTabPath = IS_PUBLIC ? `/frontend/#/components/${folderName}/${tabId}` : `/#/components/${folderName}/${tabId}`;

                        window.history.pushState({}, '', getTabPath);
                    }}>
                    <Tab id="examples" title="Examples">
                        <ExamplesPanel exampleSlot={exampleSlot} />
                    </Tab>
                    {interactionSlot ? (
                        <Tab id="interaction" title="Interactions">
                            {interactionSlot}
                        </Tab>
                    ) : null}
                    <Tab id="technical" title="Technical specification">
                        <TechnicalSpecifications
                            techSpecDescription={techSpecDescription}
                            componentProps={libraryComponent}
                        />
                    </Tab>

                    {componentSpecs.length > 0 && (
                        <Tab id="design" title="Design specification">
                            <DesignSpecs componentSpecs={componentSpecs} />
                        </Tab>
                    )}

                    {themingSpecs.length > 0 && (
                        <Tab id="theming" title="Theming">
                            <ThemingSpecs themingSpecs={themingSpecs} />
                        </Tab>
                    )}
                </Tabs>
            </div>
        </div>
    );
};

export {ComponentDoc};
