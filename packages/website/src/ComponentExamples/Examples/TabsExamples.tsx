import React, {useState} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {generateCodeSample} from './exampleHelpers';

import {Tabs, Tab} from '@cmds/tabs';

interface ComponentProps {
    [key: string]: any;
}

const TabsExamplePreview = ({componentProps}: ComponentProps) => {
    const {supplementaryText, appearance} = componentProps;

    return (
        <React.Fragment>
            {appearance === 'dark' ? (
                <Tabs {...componentProps}>
                    <Tab
                        id="preview-ryan"
                        title="Ryan Yu"
                        supplementaryText={supplementaryText && '2017'}
                    >
                        Ryan likes basketball
                    </Tab>
                    <Tab
                        id="preview-chris"
                        title="Chris Wright"
                        supplementaryText={supplementaryText && '2015'}
                    >
                        Chris likes avocado
                    </Tab>
                    <Tab
                        id="preview-georgie"
                        title="Georgie Cooke"
                        supplementaryText={supplementaryText && '2015'}
                    >
                        Georgie likes orange
                    </Tab>
                </Tabs>
            ) : (
                <Tabs {...componentProps}>
                    <Tab
                        id="preview-krystalyn"
                        title="Krystalyn De Mesa"
                        supplementaryText={supplementaryText && '2016'}
                    >
                        Hi Krystalyn!
                    </Tab>
                    <Tab
                        id="preview-pat"
                        title="Pat Koong"
                        supplementaryText={supplementaryText && '2016–2019'}
                    >
                        Bye Pat <span role="img">😢</span> Come back
                    </Tab>
                    <Tab
                        id="preview-dan"
                        title="Daniel Salom"
                        supplementaryText={supplementaryText && '2016'}
                    >
                        Hello Dan!
                    </Tab>
                    <Tab
                        id="preview-elle"
                        title="Elle Hennessy"
                        supplementaryText={supplementaryText && '2018'}
                    >
                        Hey Elle!
                    </Tab>
                    <Tab
                        id="preview-gemma"
                        title="Gemma Wong"
                        supplementaryText={supplementaryText && '2019'}
                    >
                        Howdy Gemma!
                    </Tab>
                </Tabs>
            )}
        </React.Fragment>
    );
}

const codeSampleConfig = {
    componentName: `Tabs`,
    children: `<Tab
        id="tab-1"
        title="Ryan Yu"
    >
        Ryan likes basketball
    </Tab>
    <Tab
        id="tab-2"
        title="Chris Wright"
    >
        Chris likes avocado
    </Tab>
    <Tab
        id="tab-3"
        title="Georgie Cooke"
    >
        Georgie likes orange
    </Tab>`,
    implicitProperties: {
        supplementaryText: true,
    },
    defaultProperties: `id="tabs-1"
    label="UI Services"`,
    conditionalProperties: {
        appearance: {
            dark: {
                appearance: 'dark',
            },
            bright: {
                appearance: 'bright',
            },
        },
        supplementaryText: {
            true: {
                children: `<Tab
        id="tab-1"
        title="Ryan Yu"
        supplementaryText="2017"
    >
        Ryan likes basketball
    </Tab>
    <Tab
        id="tab-2"
        title="Chris Wright"
        supplementaryText="2015"
    >
        Chris likes avocado
    </Tab>
    <Tab
        id="tab-3"
        title="Georgie Cooke"
        supplementaryText="2015"
    >
        Georgie likes orange
    </Tab>`
            },
        },
        children: {
            children: 'ergdd'
        }
    },
    properties: {
        appearance: {
            type: 'string',
            disabledBy: {},
        },
        supplementaryText: {
            type: true,
            disabledBy: {
                supplementaryText: [false],
            }
        },
        children: {
            type: 'string',
            disabledBy: {
                appearance: ['bright']
            }
        }
    },
};

const TabsExamples = () => {
    const [stateProps, onSetStateProps] = useState({});

    const codeSample = generateCodeSample(codeSampleConfig, stateProps);

    return (
        <React.Fragment>
            <InteractiveExample
                onPropChange={(change) => onSetStateProps(change)}
                id="tabs"
                defaultProps={
                    {
                        appearance: 'dark',
                    }
                }
                attributesData={
                    {
                        'Appearance': [
                            {
                                type: 'choice',
                                propName: 'appearance',
                                value: 'dark',
                                displayName: 'Dark',
                            },
                            {
                                type: 'choice',
                                propName: 'appearance',
                                value: 'bright',
                                displayName: 'Bright',
                            },
                        ],
                        'Attributes': [
                            {
                                type: 'boolean',
                                propName: 'supplementaryText',
                                value: true,
                                displayName: 'Supplementary text',
                            },
                        ]
                    }
                }
                component={(componentProps) => <TabsExamplePreview {...componentProps} />}
                code={codeSample}
            />
        </React.Fragment>
    );
}

export {TabsExamples};
