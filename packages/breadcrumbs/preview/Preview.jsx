import React, { Component } from 'react';
import { ReactPreviewApp } from '@cm-utils/react-preview-app';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';
import { Breadcrumbs } from '../src/index.js';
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
            <Breadcrumbs
                data={[
                    {
                        displayValue: 'Hello world',
                        id: 'a',
                        url: 'https://cmds.campmon.com/'
                    },
                    {
                        displayValue: 'Good morning',
                        id: 'b',
                        url: 'https://cmds.campmon.com/'
                    },
                    {
                        displayValue: 'Buona notte',
                        id: 'c',
                        url: 'https://cmds.campmon.com/'
                    }
                ]}
            />
        )
    }
];

export { Preview };
