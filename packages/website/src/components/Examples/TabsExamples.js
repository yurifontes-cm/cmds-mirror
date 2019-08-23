import React from 'react';
import {Tabs, Tab} from '@cmds/tabs';
import {Spacing} from '@cmds/spacing';
import {CodeBlock} from '~components/CodeBlock';

const TabsExamples = () => (
    <React.Fragment>
        <Spacing type="inside-vertical">
            <Spacing type="children" size="large">
                <Tabs label="UI Services">
                    <Tab
                        id="ryan"
                        title="Ryan Yu"
                    >
                        Ryan likes basketball
                    </Tab>
                    <Tab
                        id="chris"
                        title="Chris Wright"
                    >
                        Chris likes avocado
                    </Tab>
                    <Tab
                        id="georgie"
                        title="Georgie Cooke"
                    >
                        Georgie likes orange
                    </Tab>
                </Tabs>
                <CodeBlock>
{`<Tabs label="Label for tab group">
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
</Tabs>`}
                </CodeBlock>
                <h3 className="doc-h3">Tabs with supplementary text</h3>
                <Tabs label="UI Services">
                    <Tab id="ryan" supplementaryText="2017" title="Ryan Yu">
                        Ryan likes basketball
                    </Tab>
                    <Tab id="chris" supplementaryText="2015" title="Chris Wright">
                        Chris likes avocado
                    </Tab>
                    <Tab id="georgie" supplementaryText="2015" title="Georgie Cooke">
                        Georgie likes orange
                    </Tab>
                </Tabs>
                <CodeBlock>
{`<Tabs label="Label for tab group">
    <Tab
        id="tab-id-1"
        supplementaryText="Supplementary text"
        title="Tab text"
    >
        Tab content
    </Tab>
    <Tab
        id="tab-id-2"
        supplementaryText="Supplementary text"
        title="Tab text"
    >
        Tab content
    </Tab>
    <Tab
        id="tab-id-3"
        supplementaryText="Supplementary text"
        title="Tab text"
    >
        Tab content
    </Tab>
</Tabs>`}
                </CodeBlock>
                <h3 className="doc-h3">Bright appearance</h3>
                <Tabs appearance="bright" label="Design">
                    <Tab
                        id="krystalyn"
                        title="Krystalyn De Mesa"
                    >
                        Hi Krystalyn!
                    </Tab>
                    <Tab
                        id="pat"
                        title="Pat Koong"
                    >
                        Yo Pat!
                    </Tab>
                    <Tab
                        id="dan"
                        title="Daniel Salom"
                    >
                        Hello Dan!
                    </Tab>
                    <Tab
                        id="elle"
                        title="Elle Hennessy"
                    >
                        Hey Elle!
                    </Tab>
                </Tabs>
                <CodeBlock>
{`<Tabs
    appearance="bright"
    label="Label for tab group"
>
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
</Tabs>`}
                </CodeBlock>
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {TabsExamples};
