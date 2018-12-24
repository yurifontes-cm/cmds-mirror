import React from 'react';
import {Tabs, Tab} from '@cmds/tabs';
import {CodeBlockExample} from '~components/CodeBlock';

const TabsExamples = () => (
    <React.Fragment>
        <CodeBlockExample
            codeString={`<Tabs label="Subscribers">
    <Tab
        id="active"
        title="Active"
    >
        Active subscribers
    </Tab>
    <Tab
        id="unsubscribed"
        title="Unsubscribed"
    >
        Unsubscribed
    </Tab>
    <Tab
        id="bounced"
        title="Bounced"
    >
        Bounced
    </Tab>
    <Tab
        id="deleted"
        title="Deleted"
    >
        Deleted
    </Tab>
</Tabs>`}
            id="default"
            title="Default"
        >
            <Tabs label="Subscribers">
                <Tab
                    id="active"
                    title="Active"
                >
                    Active subscribers
                </Tab>
                <Tab
                    id="unsubscribed"
                    title="Unsubscribed"
                >
                    Unsubscribed
                </Tab>
                <Tab
                    id="bounced"
                    title="Bounced"
                >
                    Bounced
                </Tab>
                <Tab
                    id="deleted"
                    title="Deleted"
                >
                    Deleted
                </Tab>
            </Tabs>
        </CodeBlockExample>

        <CodeBlockExample
            codeString={`<Tabs label="UI Services">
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
</Tabs>`}
            id="with-supp-text"
            title="Supplementary text"
        >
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
        </CodeBlockExample>
    </React.Fragment>
);

export { TabsExamples };
