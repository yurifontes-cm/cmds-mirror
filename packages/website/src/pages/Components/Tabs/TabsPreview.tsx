import React, {Component} from 'react';
import {Tabs, Tab} from '@cmds/tabs';

const TabsPreview = () => (
    <React.Fragment>
        <Tabs id="tabs-preview" appearance="dark" label="UI Services">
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
    </React.Fragment>
);

export {TabsPreview};
