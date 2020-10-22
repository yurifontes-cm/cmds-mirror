import React, {Component} from 'react';
import {Tabs, Tab} from '@cmds/tabs';

const TabsPreview = () => (
    <React.Fragment>
        <Tabs id="tabs-preview" appearance="dark" label="Apps">
            <Tab id="campaigns" title="Journeys">
                Journeys
            </Tab>
            <Tab id="lists" title="Lists">
                Lists
            </Tab>
            <Tab id="campaigns" title="Campaigns">
                Campaigns
            </Tab>
        </Tabs>
    </React.Fragment>
);

export {TabsPreview};
