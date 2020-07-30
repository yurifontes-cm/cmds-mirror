import React, {useEffect, useState} from 'react';
import {IntroPreview} from '../../components/IntroPreview';
import {PageHeading} from '../../components/PageHeading';
import {Spacing} from '@cmds/spacing';

import {Tabs, Tab} from '@cmds/tabs';
import {docsByName} from '../../data/docsByName';
import {docsVariablesByName} from '../../data/docsVariablesByName';

import {TechnicalSpecifications} from './TechnicalSpecifications';
import {ExamplesPanel} from './ExamplesPanel';
import {DesignSpecs} from './DesignSpecs';

interface ComponentDoc {
    name: any;
    previewSlot?: React.ReactNode;
    guideSlot?: React.ReactNode;
    exampleSlot?: React.ReactNode;
    routeProps: any;
}

const ComponentDoc = ({name, previewSlot, guideSlot, exampleSlot, routeProps}: ComponentDoc) => {
    const {match} = routeProps;
    const {params} = match;
    const {topic} = params;
    const docLookup = docsByName as any;

    const variablesLookup = docsVariablesByName as any;

    const libraryComponent = docLookup[name] as any;

    const {folderName} = libraryComponent;

    const componentSpecs = variablesLookup[name] as any;

    const componentName = name.toLowerCase().replace(/\s+/g, '-');

    const [currentTab, setActiveTab] = useState('examples');

    const activeTopicMap: {[key: string]: string} = {
        examples: 'examples',
        design: 'design',
        technical: 'technical',
        0: 'examples',
        1: 'technical',
        2: 'design',
    };

    useEffect(() => {
        if (topic === undefined) {
            setActiveTab('examples');
            return;
        }

        document.title = `${name} component | CMDS Website`;

        const activeTabTopic = activeTopicMap[topic] || activeTopicMap.examples;

        setActiveTab(activeTabTopic);

        const targetId = document.querySelector(`#tab-name-${topic}`);

        if (targetId) {
            window.setTimeout(() => {
                targetId.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                    inline: 'nearest',
                });
            }, 0);
        }
    }, []);

    console.log('component specs', componentSpecs);

    return (
        <div>
            <PageHeading title={name} introduction={libraryComponent.shortdesc} />

            <IntroPreview>{previewSlot}</IntroPreview>

            <Spacing bottom="large" top="large">
                {guideSlot}
            </Spacing>

            <div className="cmds-docs-component-categories">
                <Tabs
                    id={`tab-${componentName}`}
                    label="UI Services"
                    appearance="dark"
                    activeTab={currentTab}
                    onSelect={(tab, tabId) => {
                        setActiveTab(tabId as string);

                        window.history.pushState({}, '', `/#/components/${folderName}/${tabId}`);
                    }}>
                    <Tab id="examples" title="Examples">
                        <ExamplesPanel exampleSlot={exampleSlot} />
                    </Tab>
                    <Tab id="technical" title="Technical specification">
                        <TechnicalSpecifications componentProps={libraryComponent} />
                    </Tab>
                    {componentSpecs.length > 0 && (
                        <Tab id="design" title="Design specification">
                            <DesignSpecs componentSpecs={componentSpecs} />
                        </Tab>
                    )}
                </Tabs>
            </div>
        </div>
    );
};

export {ComponentDoc};
