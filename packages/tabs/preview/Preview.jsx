import React, { Component } from 'react';
import { ReactPreviewApp } from '@cm-utils/react-preview-app';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';
import { Tabs, Tab } from '../src/index.js';
import '@cm-utils/polyfills';

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

const examples = [
    {
        name: 'Default',
        component: () => (
            <Tabs label="UI Services">
                <Tab id="ryan"
supplementaryText="2017"
title="Ryan Yu">
                    Ryan likes basketball
                </Tab>
                <Tab id="chris"
supplementaryText="2015"
title="Chris Wright">
                    Chris likes avocado
                </Tab>
                <Tab id="georgie"
supplementaryText="2015"
title="Georgie Cooke">
                    Georgie likes orange
                </Tab>
            </Tabs>
        )
    },
    {
        name: 'No supp text',
        component: () => (
            <Tabs label="UI Services">
                <Tab id="ryan"
title="Ryan Yu">
                    Ryan likes basketball
                </Tab>
                <Tab id="chris"
title="Chris Wright">
                    Chris likes avocado
                </Tab>
                <Tab id="georgie"
title="Georgie Cooke">
                    Georgie likes orange
                </Tab>
            </Tabs>
        )
    }
];

export { Preview };
