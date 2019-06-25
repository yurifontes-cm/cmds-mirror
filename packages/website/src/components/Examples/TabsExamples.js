import React from 'react';
import {Tabs, Tab} from '@cmds/tabs';
import {Spacing} from '@cmds/spacing';
import {CodeBlock, CodeBlockExample} from '~components/CodeBlock';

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
            </Spacing>
        </Spacing>
    </React.Fragment>
);

export {TabsExamples};
