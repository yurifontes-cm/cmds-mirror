import React from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';

import {Tabs, Tab} from '@cmds/tabs';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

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

const TabsExamples = () => (
    <React.Fragment>
        <InteractiveExample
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
            code={
`<Tabs label="Label for tab group">
    <Tab
        id="tab-id-1"
        title="Tab text"
    >
        Tab content
    </Tab>
    <Tab
        id="tab-id-2"
        title="Tab text"
    >
        Tab content
    </Tab>
    <Tab
        id="tab-id-3"
        title="Tab text"
    >
        Tab content
    </Tab>
</Tabs>`
            }
        />
    </React.Fragment>
);

export {TabsExamples};
